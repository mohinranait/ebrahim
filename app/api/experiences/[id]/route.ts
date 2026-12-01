import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import connectDB from "@/lib/mongodb";
import Experience from "@/models/Experience";

export const dynamic = "force-dynamic";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await request.json();

    const updateFields: Record<string, unknown> = {};
    const unsetFields: Record<string, 1> = {};

    const allowedFields = [
      "company",
      "position",
      "type",
      "startDate",
      "current",
      "description",
      "achievements",
      "technologies",
      "teamSize",
      "location",
      "companyWebsite",
      "order",
    ] as const;

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateFields[field] = body[field];
      }
    }

    if (body.current === true || body.endDate === null || body.endDate === "") {
      unsetFields.endDate = 1;
    } else if (body.endDate !== undefined) {
      updateFields.endDate = body.endDate;
    }

    const updateQuery: Record<string, unknown> = { $set: updateFields };
    if (Object.keys(unsetFields).length > 0) {
      updateQuery.$unset = unsetFields;
    }

    const experience = await Experience.findByIdAndUpdate(
      params.id,
      updateQuery,
      { new: true, runValidators: true }
    );

    if (!experience) {
      return NextResponse.json(
        { success: false, error: "Experience not found" },
        { status: 404 }
      );
    }

    revalidateTag("portfolio");
    revalidatePath("/");
    revalidatePath("/cv");

    return NextResponse.json({ success: true, data: experience });
  } catch (error) {
    console.error("PUT /api/experiences/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to update experience",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const experience = await Experience.findByIdAndDelete(params.id);
    if (!experience) {
      return NextResponse.json(
        { success: false, error: "Experience not found" },
        { status: 404 }
      );
    }

    revalidateTag("portfolio");
    revalidatePath("/");
    revalidatePath("/cv");

    return NextResponse.json({
      success: true,
      message: "Experience deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to delete experience" },
      { status: 500 }
    );
  }
}
