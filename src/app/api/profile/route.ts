import { db } from "@/db";
import { profiles } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const rows = await db.select().from(profiles).orderBy(desc(profiles.id)).limit(1);
    return NextResponse.json({ profile: rows[0] ?? null });
  } catch { return NextResponse.json({ profile: null }); }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const [row] = await db.insert(profiles).values({
      name: body.name ?? "Student", goal: body.goal ?? "Life Mastery", level: body.level ?? "beginner",
      xp: body.xp ?? 0, streak: body.streak ?? 0, settings: body.settings ?? {},
    }).returning();
    return NextResponse.json({ profile: row });
  } catch (e) { return NextResponse.json({ error: "Could not save profile" }, { status: 500 }); }
}
