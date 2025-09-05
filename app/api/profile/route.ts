import { auth } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";
import type { UserProfile } from "@/types"; 
import type { ProcessedProfile } from "@/types/processedprofile";

async function getUserAndClient() {
  const session = await auth();
  if (!session) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { session, supabase };
}

// merged return type
export type UserWithProfile = UserProfile & Partial<ProcessedProfile>;

export async function GET() {
  const { error, session, supabase } = (await getUserAndClient()) as any;
  if (error) return error;

  // fetch resume row for this user
  const { data: resume, error: dbError } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", session.user.id) // 👈 match FK not id
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  const userWithProfile: UserWithProfile = {
    ...session.user,
    ...(resume?.data as ProcessedProfile), // resume.data holds JSON profile
  };

  return NextResponse.json(userWithProfile);
}

export async function POST(req: Request) {
  const { error, session, supabase } = (await getUserAndClient()) as any;
  if (error) return error;

  const body: Partial<ProcessedProfile> = await req.json();

  const { error: dbError } = await supabase
    .from("resumes")
    .update({ data: body })
    .eq("user_id", session.user.id);

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const { error, session, supabase } = (await getUserAndClient()) as any;
  if (error) return error;

  const body: Partial<ProcessedProfile> = await req.json();

  const { error: dbError } = await supabase
    .from("resumes")
    .upsert(
      { user_id: session.user.id, data: body },
      { onConflict: "user_id" }
    );

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
