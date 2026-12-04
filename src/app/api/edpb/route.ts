import { NextResponse } from "next/server";
import { getEDPBArticles } from "@/lib/edpb";

export async function GET() {
  const articles = await getEDPBArticles();

  return NextResponse.json(articles);
}
