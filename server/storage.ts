/**
 * Supabase Storage (replaces opsora's Cloudinary).
 *
 * Buckets (create them once in Supabase → Storage, or run `npm run storage:setup`):
 * - `avatars` — public, profile photos
 * - `academy` — private, course videos and documents; read through short signed URLs
 *
 * Only the server talks to Storage with the service-role key. Browsers upload
 * course files straight to Storage with a one-time signed upload URL.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const AVATAR_BUCKET = "avatars";
export const ACADEMY_BUCKET = "academy";

let client: SupabaseClient | null = null;

export function isStorageConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getStorage() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase Storage is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }
  client ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client.storage;
}

export async function ensureBuckets() {
  const storage = getStorage();
  const { data: existing, error } = await storage.listBuckets();
  if (error) throw error;
  const names = new Set(existing.map((b) => b.name));
  if (!names.has(AVATAR_BUCKET)) {
    const { error: e } = await storage.createBucket(AVATAR_BUCKET, {
      public: true,
      fileSizeLimit: 2 * 1024 * 1024,
      allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
    });
    if (e) throw e;
  }
  if (!names.has(ACADEMY_BUCKET)) {
    const { error: e } = await storage.createBucket(ACADEMY_BUCKET, { public: false, fileSizeLimit: 50 * 1024 * 1024 }); // Supabase Free caps uploads at 50 MB
    if (e) throw e;
  }
}
