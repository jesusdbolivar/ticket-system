"use client"

import {getSupabaseBrowserClient} from "@/src/supabase-utils/browserClient"
import { useEffect } from "react";

export default function Home() {
  useEffect(()=>{
    const supabase = getSupabaseBrowserClient();
    supabase.storage.listBuckets().then((result)=>{
      console.log("Bucket List", result);      
    })
  },[])
}
