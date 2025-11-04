import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Get all products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}

// Create new product (admin only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, price, stock, image, categoryId } = body;

    if (!name || !description || !price || !stock || !image || !categoryId) {
      return new NextResponse("Missing fields", { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        stock,
        image,
        categoryId,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}
