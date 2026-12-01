import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const accessBy = request.nextUrl.searchParams.get("accessBy") || "user";
    const query: Record<string, unknown> = {};
    if (accessBy === "user") {
      query.status = true;
    }
    const projects = await Project.find(query)
      .select(
        "title description image technologies liveUrl githubUrl featured status topPriority order"
      )
      .sort({ order: 1, topPriority: -1, createdAt: -1 })
      .lean();
    return NextResponse.json(
      { success: true, data: projects },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    if (body.order === undefined) {
      const lastProject = await Project.findOne({})
        .sort({ order: -1 })
        .lean<{ order?: number }>();
      body.order =
        typeof lastProject?.order === "number" ? lastProject.order + 1 : 0;
    }

    const project = await Project.create(body);
    revalidateTag("portfolio");
    revalidatePath("/");
    return NextResponse.json({ success: true, data: project }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create project" },
      { status: 500 }
    );
  }
}
