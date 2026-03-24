import 'dotenv/config';
import prisma from './src/utils/prisma';

async function main() {
  const allSuggestions = await prisma.suggestion.findMany({
    include: { user: true }
  });
  console.log('Suggestions in DB:', JSON.stringify(allSuggestions, null, 2));
}

main().catch(console.error).finally(() => prisma.$disconnect());
