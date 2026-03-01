/**
 * Database query layer — replaces the static mock arrays in data.ts.
 * All functions call Supabase and return the same shapes used by pages.
 *
 * Server Components: import from here directly (uses server Supabase client).
 * Client Components: prefer calling via Server Actions or Route Handlers.
 */

import { createClient } from "@/lib/supabase/server";

// ── Re-export existing types from data.ts so pages need zero changes ─────────
export type {
  Venue,
  Booking,
  Review,
  Capacity,
  Pricing,
  FoodAndDrink,
  Technology,
  VenueFeatures,
  Equipment,
} from "@/lib/data";

// ── Venues ────────────────────────────────────────────────────────────────────

/**
 * Fetch all published venues (used on the search page).
 */
export async function getVenues(filters?: {
  type?: string;
  city?: string;
  q?: string;
}) {
  const supabase = await createClient();

  let query = supabase
    .from("venues")
    .select(`
      *,
      venue_photos (url, public_id, sort_order, alt_text)
    `)
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (filters?.city) {
    query = query.ilike("city", filters.city);
  }
  if (filters?.type) {
    query = query.contains("type", [filters.type]);
  }
  if (filters?.q) {
    query = query.or(
      `name.ilike.%${filters.q}%,address.ilike.%${filters.q}%`,
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

/**
 * Fetch a single venue by its slug or id.
 */
export async function getVenueBySlug(slugOrId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("venues")
    .select(`
      *,
      venue_photos (url, public_id, sort_order, alt_text)
    `)
    .or(`slug.eq.${slugOrId},id.eq.${slugOrId}`)
    .single();

  if (error) return null;
  return data;
}

/**
 * Fetch all venue slugs (for generateStaticParams).
 */
export async function getAllVenueSlugs() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("venues")
    .select("slug, id")
    .eq("status", "published");
  return data ?? [];
}

/**
 * Fetch venues owned by a specific user (owner dashboard).
 */
export async function getOwnerVenues(ownerId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("venues")
    .select(`
      *,
      venue_photos (url, public_id, sort_order, alt_text)
    `)
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

// ── Bookings ──────────────────────────────────────────────────────────────────

/**
 * Fetch all bookings for a customer.
 */
export async function getCustomerBookings(customerId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("customer_id", customerId)
    .order("date", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Fetch all bookings across all venues owned by an owner.
 */
export async function getOwnerBookings(ownerId: string) {
  const supabase = await createClient();

  // First get venue IDs owned by this user
  const { data: venueRows } = await supabase
    .from("venues")
    .select("id")
    .eq("owner_id", ownerId);

  if (!venueRows?.length) return [];

  const venueIds = venueRows.map((v) => v.id);

  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .in("venue_id", venueIds)
    .order("date", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Create a new booking.
 */
export async function createBooking(booking: {
  venueId: string;
  venueName: string;
  venueImage: string;
  customerId: string;
  guestName: string;
  guestEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  guests: number;
  eventType: string;
  notes: string;
  status: "pending";
  totalPrice: number;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .insert({
      venue_id:    booking.venueId,
      venue_name:  booking.venueName,
      venue_image: booking.venueImage,
      customer_id: booking.customerId,
      guest_name:  booking.guestName,
      guest_email: booking.guestEmail,
      date:        booking.date,
      start_time:  booking.startTime,
      end_time:    booking.endTime,
      guests:      booking.guests,
      event_type:  booking.eventType,
      notes:       booking.notes,
      status:      booking.status,
      total_price: booking.totalPrice,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Update booking status (owner confirms / declines, customer cancels).
 */
export async function updateBookingStatus(
  bookingId: string,
  status: "confirmed" | "declined" | "cancelled" | "completed",
) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", bookingId);

  if (error) throw error;
}

// ── Reviews ───────────────────────────────────────────────────────────────────

/**
 * Fetch reviews for a venue.
 */
export async function getVenueReviews(venueId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("venue_id", venueId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

// ── Photo management (Server Actions) ────────────────────────────────────────

/**
 * Save Cloudinary photo metadata after a browser upload.
 */
export async function saveVenuePhoto(photo: {
  venueId: string;
  url: string;
  publicId: string;
  sortOrder?: number;
  altText?: string;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("venue_photos")
    .insert({
      venue_id:   photo.venueId,
      url:        photo.url,
      public_id:  photo.publicId,
      sort_order: photo.sortOrder ?? 0,
      alt_text:   photo.altText ?? null,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Delete a venue photo record (also call deleteVenuePhoto from cloudinary.ts
 * to remove the asset from Cloudinary storage).
 */
export async function deleteVenuePhotoRecord(photoId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("venue_photos")
    .delete()
    .eq("id", photoId);

  if (error) throw error;
}
