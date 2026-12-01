import { type NextRequest, NextResponse } from "next/server"
import { revalidatePath, revalidateTag } from "next/cache"
import connectDB from "@/lib/mongodb"
import Experience from "@/models/Experience"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    await connectDB()
    const experiences = await Experience.find({})
      .select("company position type startDate endDate current description achievements technologies teamSize location order")
      .sort({
        current: -1,
        startDate: -1,
        order: 1,
      })
      .lean();
    return NextResponse.json({ success: true, data: experiences })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch experiences" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    const experience = await Experience.create(body)
    revalidateTag("portfolio")
    revalidatePath("/")
    revalidatePath("/cv")
    return NextResponse.json({ success: true, data: experience }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create experience" }, { status: 500 })
  }
}
