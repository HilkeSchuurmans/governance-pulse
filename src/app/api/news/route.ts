import { NextResponse } from "next/server";
import { getAllNews } from "@/lib/news";

export async function GET() {
  const articles = await getAllNews();

  return NextResponse.json(articles);
}