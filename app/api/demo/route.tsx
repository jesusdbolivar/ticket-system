import { getSupabaseCookiesUtilClient } from "@/src/supabase-utils/cookiesUtilClient";
import { NextResponse } from "next/server";

export async function GET(request:NextResponse) {
  const supabase = getSupabaseCookiesUtilClient();
  const buckets = await supabase.storage.listBuckets();
  return NextResponse.json(buckets);
}
