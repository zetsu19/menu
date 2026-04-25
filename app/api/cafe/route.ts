import { prisma } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const cafe = await prisma.cafe.create({
      data: {
        ownerId: userId,
        name: body.name,
        description: body.description,
        phone: body.phone,
        address: body.address,
      },
    });

    return Response.json(cafe);
  } catch (error) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
