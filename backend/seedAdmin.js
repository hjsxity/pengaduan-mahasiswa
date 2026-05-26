const bcrypt = require('bcryptjs');
const prisma = require('./prisma');

async function main() {
  const email = 'admin@polimdo.ac.id';
  const password = 'admin123';

  const existing = await prisma.user.findUnique({
    where: { email }
  });

  if (existing) {
    console.log('Admin sudah ada.');
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      nama: 'Administrator',
      email,
      password: hashedPassword,
      role: 'ADMIN'
    }
  });

  console.log('Admin berhasil dibuat.');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });