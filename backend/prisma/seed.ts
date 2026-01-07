import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding buses...");

  await prisma.bus.createMany({
    data: [
      {
        name: "KPN Travels",
        from: "Chennai",
        to: "Bangalore",
        departure: "08:00 AM",
        arrival: "12:30 PM",
        rating: 4.5,
        price: 550,
        seats: 40
      },
      {
        name: "SRM Bus",
        from: "Chennai",
        to: "Coimbatore",
        departure: "07:00 AM",
        arrival: "02:00 PM",
        rating: 4.2,
        price: 700,
        seats: 45
      }
    ]
  });

  console.log("Bus seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
