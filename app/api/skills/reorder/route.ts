import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import connectDB from "@/lib/mongodb";
import Skill from "@/models/Skill";

export const dynamic = "force-dynamic";

export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const orderedIds = Array.isArray(body?.orderedIds)
      ? body.orderedIds.filter((id: unknown) => typeof id === "string" && id.trim())
      : [];

    if (orderedIds.length === 0) {
      return NextResponse.json(
        { success: false, error: "orderedIds array is required" },
        { status: 400 }
      );
    }

    const bulkOps = orderedIds.map((id: string, index: number) => ({
      updateOne: {
        filter: { _id: id },
        update: { $set: { order: index } },
      },
    }));

    await Skill.bulkWrite(bulkOps);

    const updatedSkills = await Skill.find({}).sort({ order: 1, createdAt: -1 });

    revalidateTag("portfolio");
    revalidatePath("/");
    revalidatePath("/admin/dashboard");

    return NextResponse.json(
      { success: true, data: updatedSkills },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("PUT /api/skills/reorder error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to reorder skills" },
      { status: 500 }
    );
  }
}
