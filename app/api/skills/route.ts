import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import connectDB from "@/lib/mongodb";
import Skill from "@/models/Skill";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const skills = await Skill.find({})
      .select("name level category icon image color status order")
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json(
      { success: true, data: skills },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch skills" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    if (body.order === undefined) {
      const lastSkill = await Skill.findOne({}).sort({ order: -1 }).lean<{ order?: number }>();
      body.order = typeof lastSkill?.order === "number" ? lastSkill.order + 1 : 0;
    }

    const skill = await Skill.create(body);
    revalidateTag("portfolio");
    revalidatePath("/");
    return NextResponse.json({ success: true, data: skill }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create skill" },
      { status: 500 }
    );
  }
}
