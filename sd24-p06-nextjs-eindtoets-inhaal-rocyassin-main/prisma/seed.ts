import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb({
  host: "localhost",
  user: "root",
  password: "",
  database: "game_marketplace",
  port: 3306,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.game.createMany({
    data: [
      { title: "Cyber Strike", price: 59.99, genre: "Action", sales: 1200 },
      { title: "Shadow Warfare", price: 49.99, genre: "Action", sales: 850 },
      { title: "Dragon Realms", price: 69.99, genre: "RPG", sales: 2300 },
      { title: "Mystic Quest", price: 39.99, genre: "RPG", sales: 1500 },
      { title: "Lost Horizon", price: 44.99, genre: "Adventure", sales: 1800 },
      { title: "Ocean Explorer", price: 29.99, genre: "Adventure", sales: 950 },
      { title: "Street Racer", price: 49.99, genre: "Sports", sales: 3100 },
      { title: "Pro Football 2025", price: 59.99, genre: "Sports", sales: 2700 },
      { title: "Pixel Dreams", price: 19.99, genre: "Indie", sales: 4200 },
      { title: "Neon Drift", price: 14.99, genre: "Indie", sales: 3500 },
    ],
  });

  console.log("Seed completed");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
