/**
 * Cloudinary utilities for BookAFeast.
 * Handles venue photo uploads and optimised URL generation.
 *
 * Setup:
 *  1. Create a Cloudinary account at https://cloudinary.com (free)
 *  2. In Settings → Upload → Add upload preset (unsigned, folder: "bookafeast/venues")
 *  3. Add env vars to .env.local (see .env.local.example)
 */

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!;
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!;

// ── Preset image sizes — limits unique transform variants ──────────────────

export const IMAGE_SIZES = {
  thumbnail: { w: 400,  h: 300  },  // venue cards, grids
  card:      { w: 800,  h: 600  },  // listing cards, hero sm
  gallery:   { w: 1200, h: 800  },  // gallery view
  hero:      { w: 1920, h: 1080 },  // full-width hero
} as const;

export type ImageSize = keyof typeof IMAGE_SIZES;

// ── URL builder ────────────────────────────────────────────────────────────

/**
 * Build an optimised Cloudinary delivery URL.
 * Each unique size is only generated once then cached on CDN.
 *
 * @param publicId   Cloudinary public_id stored on the venue_photos row
 * @param size       One of the preset sizes in IMAGE_SIZES
 */
export function venueImageUrl(publicId: string, size: ImageSize = "card"): string {
  const { w, h } = IMAGE_SIZES[size];
  const transforms = [
    `c_fill,w_${w},h_${h}`,  // crop to exact dimensions
    "f_auto",                  // auto format (WebP / AVIF where supported)
    "q_auto",                  // smart compression (~40% smaller)
    "dpr_auto",                // retina-aware (2x on HiDPI)
  ].join(",");

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${publicId}`;
}

// ── Upload ────────────────────────────────────────────────────────────────

export interface UploadResult {
  url: string;       // Original secure URL
  publicId: string;  // Cloudinary public_id — store this, not the full URL
  width: number;
  height: number;
  bytes: number;
}

/**
 * Upload a venue photo from the browser (unsigned upload via upload preset).
 * Returns the Cloudinary public_id which you then save to venue_photos table.
 *
 * @throws Error if file exceeds 10 MB or upload fails
 */
export async function uploadVenuePhoto(file: File): Promise<UploadResult> {
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Photo must be under 10 MB");
  }

  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", UPLOAD_PRESET);
  form.append("folder", "bookafeast/venues");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: form },
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: { message?: string } }).error?.message ?? "Upload failed");
  }

  const data = await res.json() as {
    secure_url: string;
    public_id: string;
    width: number;
    height: number;
    bytes: number;
  };

  return {
    url:      data.secure_url,
    publicId: data.public_id,
    width:    data.width,
    height:   data.height,
    bytes:    data.bytes,
  };
}

/**
 * Upload multiple photos concurrently (max 6 at a time to respect free tier).
 */
export async function uploadVenuePhotos(files: File[]): Promise<UploadResult[]> {
  const CONCURRENCY = 6;
  const results: UploadResult[] = [];

  for (let i = 0; i < files.length; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(batch.map(uploadVenuePhoto));
    results.push(...batchResults);
  }

  return results;
}

// ── Delete (server-side only — requires API secret) ───────────────────────

/**
 * Delete a Cloudinary asset by public_id.
 * Call from a Server Action or Route Handler only (uses CLOUDINARY_API_SECRET).
 */
export async function deleteVenuePhoto(publicId: string): Promise<void> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!;
  const apiKey    = process.env.CLOUDINARY_API_KEY!;
  const apiSecret = process.env.CLOUDINARY_API_SECRET!;

  const timestamp = Math.round(Date.now() / 1000);
  const toSign    = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;

  // Simple SHA1 for the signature
  const encoder = new TextEncoder();
  const data     = encoder.encode(toSign);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  const signature  = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  const form = new FormData();
  form.append("public_id", publicId);
  form.append("timestamp", String(timestamp));
  form.append("api_key", apiKey);
  form.append("signature", signature);

  await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
    { method: "POST", body: form },
  );
}
