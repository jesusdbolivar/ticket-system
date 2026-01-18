"use client"

import {createSupabaseClient} from "@/src/supabase-utils/client"
import { useEffect } from "react";

export default function Home() {
  useEffect(()=>{
    const supabase = createSupabaseClient();
    supabase.storage.listBuckets().then((result)=>{
      console.log("Bucket List", result);      
    })
  },[])
}
