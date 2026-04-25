import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

type OrderItemInput = {
  itemId: string;
  price: number;
  quantity: number;
};

type CreateOrderBody = {
  cafeId: string;
  customerName?: string;
  customerPhone?: string;
  tableNumber?: string;
  items: OrderItemInput[];
};

export async function POST(req: Request) {
  try {
    const body: CreateOrderBody = await req.json();

    const { cafeId, customerName, customerPhone, tableNumber, items } = body;

    if (!cafeId || !items?.length) {
      return NextResponse.json(
        { error: "cafeId and items are required" },
        { status: 400 }
      );
    }

    const totalPrice = items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const order = await prisma.order.create({
      data: {
        cafeId,
        customerName,
        customerPhone,
        tableNumber,
        totalPrice,
        items: {
          create: items.map((item) => ({
            itemId: item.itemId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}