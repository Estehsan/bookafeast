/**
 * Supabase database types — mirrors the SQL schema.
 * Run `npx supabase gen types typescript --project-id YOUR_PROJECT_ID`
 * to regenerate after schema changes.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: "owner" | "customer" | "admin";
          full_name: string;
          avatar_url: string | null;
          phone: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          role: "owner" | "customer" | "admin";
          full_name: string;
          avatar_url?: string | null;
          phone?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };

      venues: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          slug: string;
          description: string | null;
          additional_description: string | null;
          address: string;
          city: string;
          lat: number;
          lng: number;
          guests: number;
          price_per_hour: number;
          rating: number;
          review_count: number;
          type: string[];
          venue_type: string[];
          amenities: string[];
          capacity: Json;
          pricing: Json;
          food_and_drink: Json;
          technology: Json;
          features: Json;
          equipment: Json;
          host_name: string;
          host_image: string | null;
          host_since: string | null;
          response_time: string | null;
          status: "draft" | "published" | "archived";
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["venues"]["Row"],
          "id" | "created_at" | "updated_at" | "rating" | "review_count"
        > &
          Partial<
            Pick<
              Database["public"]["Tables"]["venues"]["Row"],
              "id" | "created_at" | "updated_at" | "rating" | "review_count"
            >
          >;
        Update: Partial<Database["public"]["Tables"]["venues"]["Insert"]>;
      };

      venue_photos: {
        Row: {
          id: string;
          venue_id: string;
          url: string;
          public_id: string;
          sort_order: number;
          alt_text: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["venue_photos"]["Row"],
          "id" | "created_at"
        > &
          Partial<
            Pick<
              Database["public"]["Tables"]["venue_photos"]["Row"],
              "id" | "created_at"
            >
          >;
        Update: Partial<
          Database["public"]["Tables"]["venue_photos"]["Insert"]
        >;
      };

      bookings: {
        Row: {
          id: string;
          venue_id: string;
          venue_name: string;
          venue_image: string | null;
          customer_id: string;
          guest_name: string;
          guest_email: string;
          date: string;
          start_time: string;
          end_time: string;
          guests: number;
          event_type: string | null;
          notes: string | null;
          flexible_dates: boolean;
          total_price: number;
          status: "pending" | "confirmed" | "declined" | "cancelled" | "completed";
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["bookings"]["Row"],
          "id" | "created_at" | "updated_at"
        > &
          Partial<
            Pick<
              Database["public"]["Tables"]["bookings"]["Row"],
              "id" | "created_at" | "updated_at"
            >
          >;
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
      };

      reviews: {
        Row: {
          id: string;
          venue_id: string;
          customer_id: string;
          booking_id: string | null;
          rating: number;
          comment: string | null;
          author_name: string;
          author_avatar: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["reviews"]["Row"],
          "id" | "created_at"
        > &
          Partial<
            Pick<
              Database["public"]["Tables"]["reviews"]["Row"],
              "id" | "created_at"
            >
          >;
        Update: Partial<Database["public"]["Tables"]["reviews"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: "owner" | "customer" | "admin";
      booking_status: "pending" | "confirmed" | "declined" | "cancelled" | "completed";
      venue_status: "draft" | "published" | "archived";
    };
  };
};
