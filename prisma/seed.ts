import { prisma } from "@/lib/prisma";

async function main() {
  // Create categories
  const electronics = await prisma.category.create({
    data: {
      name: "Electronics",
    },
  });

  const clothing = await prisma.category.create({
    data: {
      name: "Clothing",
    },
  });

  // Create products
  await prisma.product.createMany({
    data: [
      {
        name: "Smartphone",
        description: "Latest model smartphone with amazing features",
        price: 999.99,
        stock: 50,
        image: "https://example.com/smartphone.jpg",
        categoryId: electronics.id,
      },
      {
        name: "Laptop",
        description: "Powerful laptop for work and gaming",
        price: 1499.99,
        stock: 30,
        image: "https://example.com/laptop.jpg",
        categoryId: electronics.id,
      },
      {
        name: "T-Shirt",
        description: "Comfortable cotton t-shirt",
        price: 19.99,
        stock: 100,
        image: "https://example.com/tshirt.jpg",
        categoryId: clothing.id,
      },
      {
        name: "Jeans",
        description: "Classic blue jeans",
        price: 49.99,
        stock: 75,
        image: "https://example.com/jeans.jpg",
        categoryId: clothing.id,
      },
    ],
  });

  console.log("Sample data created successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
