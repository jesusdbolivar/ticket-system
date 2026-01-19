import { getSupabaseBrowserClient } from "@/src/supabase-utils/browserClient";

export default async function ServerComponent() {
  const supabase = getSupabaseBrowserClient();
  const buckets = await supabase.storage.listBuckets();
  return (
    <div>{JSON.stringify(buckets, null, 2)}</div>
  );
}