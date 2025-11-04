import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: {
    id: string;
  };
}

// Get single product
export async function GET(request: Request, { params }: Params) {
  try {
    const product = await prisma.product.findUnique({
      where: {
        id: params.id,
      },
      include: {
        category: true,
      },
    });

    if (!product) {
      return new NextResponse("Product not found", { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}

// Update product (admin only)
export async function PATCH(request: Request, { params }: Params) {
  try {
    const body = await request.json();
    const { name, description, price, stock, image, categoryId } = body;

    if (!name || !description || !price || !stock || !image || !categoryId) {
      return new NextResponse("Missing fields", { status: 400 });
    }

    const product = await prisma.product.update({
      where: {
        id: params.id,
      },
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

// Delete product (admin only)
export async function DELETE(request: Request, { params }: Params) {
  try {
    const product = await prisma.product.delete({
      where: {
        id: params.id,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}
