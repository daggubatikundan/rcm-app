import prisma from '../../lib/db';

export async function createClaim(payload: any) {
    const claim = await prisma.claim.create({ data: payload });
    return claim;
}

export async function getClaim(id: string) {
    return prisma.claim.findUnique({ where: { id } });
}
