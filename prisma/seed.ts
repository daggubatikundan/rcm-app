export default async function seed() {
    console.log('Run prisma seed to populate demo data');
}

if (require.main === module) {
    seed().catch((e) => {
        console.error(e);
        process.exit(1);
    });
}
