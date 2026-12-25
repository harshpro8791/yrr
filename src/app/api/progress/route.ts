import { db } from "@/db";
import { progressEvents } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const rows = await db.select().from(progressEvents).orderBy(desc(progressEvents.id)).limit(100);
    return NextResponse.json({ events: rows });
  } catch { return NextResponse.json({ events: [] }); }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const [row] = await db.insert(progressEvents).values({
      category: body.category ?? "General", title: body.title ?? "Activity", xp: body.xp ?? 10, date: body.date ?? new Date().toISOString().slice(0,10),
    }).returning();
    return NextResponse.json({ event: row });
  } catch { return NextResponse.json({ error: "Could not save progress" }, { status: 500 }); }
}
