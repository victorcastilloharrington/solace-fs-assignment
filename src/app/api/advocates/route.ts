import db from "../../../db";
import { advocates } from "../../../db/schema";
import { NextRequest, NextResponse } from "next/server";
import { sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = (searchParams.get("q") ?? "").trim();
  const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? "25"));
  const offset = (page - 1) * limit;

  try {
    const query = db.select().from(advocates).limit(limit).offset(offset);

    if (q) {
      const whereCondition = sql`(
        to_tsvector('simple', ${advocates.firstName}) ||
        to_tsvector('simple', ${advocates.lastName}) ||
        to_tsvector('simple', ${advocates.degree}) ||
        to_tsvector('simple', ${advocates.city})
        @@ plainto_tsquery('simple', ${q})
    )
      OR ${advocates.yearsOfExperience}::text = ${q}
      OR ${advocates.phoneNumber}::text LIKE ${q} || '%'`;

      query.where(whereCondition);
    }

    const rows = await query;

    return NextResponse.json({ data: rows, page, limit });
  } catch (err: any) {
    console.error("DB query failed:", err);
    return NextResponse.json({ data: [], error: err.message });
  }
}
