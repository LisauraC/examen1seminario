import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  const categories = [
    "Desarrollo Web", "Diseño Gráfico", "Marketing Digital",
    "Redacción", "Video y Animación", "Soporte IT", "Consultoría"
  ]
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    })
  }
  console.log("Categorías insertadas")
}

main().then(() => prisma.$disconnect())