-- =========================================================
-- BookAFeast — Initial Schema
-- Run this in the Supabase SQL Editor (or via Supabase CLI)
-- =========================================================

-- ── Extensions ───────────────────────────────────────────

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- fuzzy text search

-- ── Enums ────────────────────────────────────────────────

CREATE TYPE user_role       AS ENUM ('customer', 'owner', 'admin');
CREATE TYPE booking_status  AS ENUM ('pending', 'confirmed', 'declined', 'cancelled', 'completed');
CREATE TYPE venue_status    AS ENUM ('draft', 'published', 'archived');

-- ── Profiles (extends auth.users) ────────────────────────

CREATE TABLE public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role        user_role    NOT NULL DEFAULT 'customer',
  full_name   TEXT         NOT NULL,
  avatar_url  TEXT,
  phone       TEXT,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'customer')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ── Venues ───────────────────────────────────────────────

CREATE TABLE public.venues (
  id                     UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id               UUID         NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name                   TEXT         NOT NULL,
  slug                   TEXT         UNIQUE NOT NULL,
  description            TEXT,
  additional_description TEXT,
  address                TEXT         NOT NULL,
  city                   TEXT         NOT NULL,
  lat                    FLOAT8       NOT NULL DEFAULT 0,
  lng                    FLOAT8       NOT NULL DEFAULT 0,
  guests                 INT          NOT NULL DEFAULT 0,
  price_per_hour         INT          NOT NULL DEFAULT 0,
  rating                 NUMERIC(3,2) NOT NULL DEFAULT 0,
  review_count           INT          NOT NULL DEFAULT 0,
  type                   TEXT[]       NOT NULL DEFAULT '{}',
  venue_type             TEXT[]       NOT NULL DEFAULT '{}',
  amenities              TEXT[]       NOT NULL DEFAULT '{}',

  -- Rich nested data as JSONB (flexible, no joins needed for reads)
  capacity               JSONB        NOT NULL DEFAULT '{}',
  pricing                JSONB        NOT NULL DEFAULT '{}',
  food_and_drink         JSONB        NOT NULL DEFAULT '{}',
  technology             JSONB        NOT NULL DEFAULT '{}',
  features               JSONB        NOT NULL DEFAULT '{}',
  equipment              JSONB        NOT NULL DEFAULT '{}',

  -- Host info (denormalized for fast reads)
  host_name              TEXT         NOT NULL DEFAULT '',
  host_image             TEXT,
  host_since             TEXT,
  response_time          TEXT,

  status                 venue_status NOT NULL DEFAULT 'draft',
  created_at             TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$;

CREATE TRIGGER venues_updated_at
  BEFORE UPDATE ON public.venues
  FOR EACH ROW EXECUTE PROCEDURE public.set_updated_at();

-- ── Venue Photos ─────────────────────────────────────────

CREATE TABLE public.venue_photos (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  venue_id    UUID        NOT NULL REFERENCES public.venues(id) ON DELETE CASCADE,
  url         TEXT        NOT NULL,
  public_id   TEXT        NOT NULL,   -- Cloudinary public_id (for deletion/transforms)
  sort_order  INT         NOT NULL DEFAULT 0,
  alt_text    TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Bookings ─────────────────────────────────────────────

CREATE TABLE public.bookings (
  id              UUID           PRIMARY KEY DEFAULT uuid_generate_v4(),
  venue_id        UUID           NOT NULL REFERENCES public.venues(id),
  venue_name      TEXT           NOT NULL,
  venue_image     TEXT,
  customer_id     UUID           NOT NULL REFERENCES public.profiles(id),
  guest_name      TEXT           NOT NULL,
  guest_email     TEXT           NOT NULL,

  date            DATE           NOT NULL,
  start_time      TIME           NOT NULL,
  end_time        TIME           NOT NULL,
  guests          INT            NOT NULL,
  event_type      TEXT,
  notes           TEXT,
  flexible_dates  BOOLEAN        NOT NULL DEFAULT FALSE,

  total_price     INT            NOT NULL DEFAULT 0,
  status          booking_status NOT NULL DEFAULT 'pending',

  created_at      TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

CREATE TRIGGER bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE PROCEDURE public.set_updated_at();

-- ── Reviews ──────────────────────────────────────────────

CREATE TABLE public.reviews (
  id            UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  venue_id      UUID        NOT NULL REFERENCES public.venues(id) ON DELETE CASCADE,
  customer_id   UUID        NOT NULL REFERENCES public.profiles(id),
  booking_id    UUID        REFERENCES public.bookings(id),
  rating        INT         NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment       TEXT,
  author_name   TEXT        NOT NULL,
  author_avatar TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (booking_id)
);

-- Auto-update venue rating aggregate when reviews change
CREATE OR REPLACE FUNCTION public.update_venue_rating()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.venues
  SET
    rating       = (SELECT ROUND(AVG(rating)::NUMERIC, 2) FROM public.reviews WHERE venue_id = COALESCE(NEW.venue_id, OLD.venue_id)),
    review_count = (SELECT COUNT(*) FROM public.reviews WHERE venue_id = COALESCE(NEW.venue_id, OLD.venue_id))
  WHERE id = COALESCE(NEW.venue_id, OLD.venue_id);
  RETURN NEW;
END;
$$;

CREATE TRIGGER reviews_update_rating
  AFTER INSERT OR UPDATE OR DELETE ON public.reviews
  FOR EACH ROW EXECUTE PROCEDURE public.update_venue_rating();

-- ── Indexes ───────────────────────────────────────────────

CREATE INDEX idx_venues_city        ON public.venues(city);
CREATE INDEX idx_venues_owner       ON public.venues(owner_id);
CREATE INDEX idx_venues_status      ON public.venues(status);
CREATE INDEX idx_venues_type        ON public.venues USING GIN (type);
CREATE INDEX idx_venues_name_trgm   ON public.venues USING GIN (name gin_trgm_ops);
CREATE INDEX idx_venue_photos_venue ON public.venue_photos(venue_id, sort_order);
CREATE INDEX idx_bookings_venue     ON public.bookings(venue_id);
CREATE INDEX idx_bookings_customer  ON public.bookings(customer_id);
CREATE INDEX idx_bookings_date      ON public.bookings(date);
CREATE INDEX idx_bookings_status    ON public.bookings(status);
CREATE INDEX idx_reviews_venue      ON public.reviews(venue_id);

-- ── Row-Level Security ────────────────────────────────────

ALTER TABLE public.profiles     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.venues       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.venue_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews      ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Public can read profiles"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Venues
CREATE POLICY "Anyone can read published venues"
  ON public.venues FOR SELECT
  USING (status = 'published' OR owner_id = auth.uid());

CREATE POLICY "Owners can insert their venues"
  ON public.venues FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can update their venues"
  ON public.venues FOR UPDATE
  USING (auth.uid() = owner_id);

CREATE POLICY "Owners can delete their venues"
  ON public.venues FOR DELETE
  USING (auth.uid() = owner_id);

-- Venue Photos
CREATE POLICY "Anyone can read venue photos"
  ON public.venue_photos FOR SELECT USING (true);

CREATE POLICY "Owners can manage their venue photos"
  ON public.venue_photos FOR ALL
  USING (
    auth.uid() = (SELECT owner_id FROM public.venues WHERE id = venue_id)
  );

-- Bookings
CREATE POLICY "Customers see their own bookings"
  ON public.bookings FOR SELECT
  USING (
    auth.uid() = customer_id
    OR auth.uid() = (SELECT owner_id FROM public.venues WHERE id = venue_id)
  );

CREATE POLICY "Authenticated users can create bookings"
  ON public.bookings FOR INSERT
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Customers can cancel their own bookings"
  ON public.bookings FOR UPDATE
  USING (
    auth.uid() = customer_id
    OR auth.uid() = (SELECT owner_id FROM public.venues WHERE id = venue_id)
  );

-- Reviews
CREATE POLICY "Anyone can read reviews"
  ON public.reviews FOR SELECT USING (true);

CREATE POLICY "Customers can write reviews for their bookings"
  ON public.reviews FOR INSERT
  WITH CHECK (auth.uid() = customer_id);
