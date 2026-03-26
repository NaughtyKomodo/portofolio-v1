import { NextResponse } from "next/server";
import { API_BASE } from "@/lib/site-config";

export async function GET() {
  try {
    const res = await fetch(`${API_BASE}/site/config`, { cache: "no-store" });
    if (!res.ok) return NextResponse.json(null, { status: res.status });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json(null, { status: 500 });
  }
}
