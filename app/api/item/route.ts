import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, price, imageUrl, cafeId, categoryId } = body;

    if (!name || !price || !cafeId) {
      return NextResponse.json(
        { error: "name, price, cafeId are required" },
        { status: 400 }
      );
    }

    const item = await prisma.item.create({
      data: {
        name,
        price: Number(price),
        imageUrl: imageUrl ?? null,
        cafeId,
        categoryId: categoryId ?? null,
      },
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error("ITEM_CREATE_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}