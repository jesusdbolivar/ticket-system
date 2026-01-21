import { Database } from "@/supabase";
import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

interface props {
    request:NextRequest
}

export const getSupabaseReqResClient = ({ request }:props) => {
  
  let response = {
    value: NextResponse.next({ request: request})
  };

  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
          });

          response.value = NextResponse.next({
            request,
          });
          
          cookiesToSet.forEach(({ name, value, options }) => {
            response.value.cookies.set(name, value, options);
          });
        },
      },
    }
  );
  return { supabase, response };
};