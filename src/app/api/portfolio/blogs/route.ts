import { NextResponse } from "next/server";
import { getHashnodePosts } from "@/lib/blogs";

export async function GET() {
  try {
    const posts = await getHashnodePosts(6);
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error fetching Hashnode posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog posts" },
      { status: 500 }
    );
  }
}
