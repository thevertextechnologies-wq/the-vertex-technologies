/** Creates the Supabase Storage buckets the workspace needs (avatars, academy). Run once. */
import { config as loadEnv } from "dotenv";
import { ensureBuckets } from "../server/storage.js";

loadEnv({ path: ".env.local", override: false });
loadEnv();

ensureBuckets()
  .then(() => console.log("Storage buckets ready: avatars (public), academy (private)"))
  .catch((error) => {
    console.error("Storage setup failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
