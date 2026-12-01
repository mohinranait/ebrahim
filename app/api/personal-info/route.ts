import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import connectDB from "@/lib/mongodb";
import PersonalInfo from "@/models/PersonalInfo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET() {
  try {
    await connectDB();
    let personalInfo = await PersonalInfo.findOne({});

    if (!personalInfo) {
      personalInfo = await PersonalInfo.create({
        name: "Md. Ebrahim",
        title: "MERN Stack Developer",
        bio: "Passionate full-stack developer with expertise in MongoDB, Express.js, React, and Node.js.",
        email: "ebrahimit49@gmail.com",
        phone: "+8801728068200",
        location: "Dhaka, Bangladesh",
        company: "SDB IT",
        joinDate: new Date("2024-03-01"),
        socialLinks: {
          github: "https://github.com/mohinranait",
          linkedin: "https://www.linkedin.com/in/mohinrana/",
        },
      });
    }

    return NextResponse.json(
      { success: true, data: personalInfo },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("GET /api/personal-info error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch personal info" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const updatePayload: Record<string, unknown> = {};
    const allowedStringFields = [
      "name",
      "title",
      "bio",
      "email",
      "phone",
      "location",
      "company",
      "experienceYears",
      "avatar",
      "resumeUrl",
    ] as const;

    for (const field of allowedStringFields) {
      if (body[field] !== undefined) {
        updatePayload[field] = body[field];
      }
    }

    if (body.joinDate !== undefined && body.joinDate !== "") {
      updatePayload.joinDate = body.joinDate;
    }

    if (body.socialLinks && typeof body.socialLinks === "object") {
      updatePayload.socialLinks = {
        github: body.socialLinks.github ?? body.github ?? "",
        linkedin: body.socialLinks.linkedin ?? body.linkedin ?? "",
        twitter: body.socialLinks.twitter ?? body.twitter ?? "",
        website: body.socialLinks.website ?? body.website ?? "",
      };
    }

    let personalInfo = await PersonalInfo.findOne({});

    if (personalInfo) {
      personalInfo = await PersonalInfo.findByIdAndUpdate(
        personalInfo._id,
        { $set: updatePayload },
        { new: true, runValidators: true }
      );
    } else {
      personalInfo = await PersonalInfo.create(updatePayload);
    }

    revalidateTag("portfolio");
    revalidateTag("github");
    revalidatePath("/");
    revalidatePath("/cv");
    revalidatePath("/admin/profile");

    return NextResponse.json(
      { success: true, data: personalInfo },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("PUT /api/personal-info error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to update personal info",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
