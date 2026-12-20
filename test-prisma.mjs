import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

try {
  const result = await prisma.$queryRaw`SELECT 1`;
  console.log('Hasil query:', result);
  console.log('Koneksi Prisma Client berhasil');
} catch (error) {
  console.error('Koneksi Prisma Client gagal:', error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
