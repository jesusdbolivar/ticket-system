import { getSupabaseCookiesUtilClient } from "@/src/supabase-utils/cookiesUtilClient";

export default function PageWithServerAction() {
  async function serverActionWithSupabase() {
    "use server";
    const supabase = getSupabaseCookiesUtilClient();
    const buckets = await supabase.storage.listBuckets();
    console.log("@server-nuevo --------", buckets);
  }

  return (
   <form action={serverActionWithSupabase}>
     <button type="submit">Run Server Action</button>
   </form>
  );
}