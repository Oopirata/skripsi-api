import { PrismaClient, HakAkses } from "@prisma/client";

export class HakAksesService {
    constructor(private readonly db: PrismaClient) { }
    public async createHakAkses(uuid: string, role: number) {
        const data = {
            uuid: uuid,
            role: role,
            // createdAt: new Date(),
        };
        return await this.db.hakAkses.create({ data: data });
    }

    public async getHakAksesByUuid(uuid: string) {
        return await this.db.hakAkses.findMany({
            where: { uuid: uuid },
        });
    }

    public async updateHakAkses(uuid: string, roles: number[]) {
        // Coerce to numeric IDs and filter invalids
        const roleIds = (Array.isArray(roles) ? roles : [])
            .map((r: any) => Number(r))
            .filter((r) => Number.isInteger(r) && r > 0);

        // Validate role existence to avoid FK errors
        if (roleIds.length) {
            const found = await this.db.role.findMany({
                where: { id: { in: roleIds } },
                select: { id: true },
            });
            const foundIds = new Set(found.map((r) => r.id));
            const missing = roleIds.filter((r) => !foundIds.has(r));
            if (missing.length) {
                throw new Error(`Invalid role id(s): ${missing.join(', ')}`);
            }
        }

        // Replace roles atomically
        await this.db.hakAkses.deleteMany({ where: { uuid } });
        if (!roleIds.length) return [];

        const created = await Promise.all(
            roleIds.map((role) =>
                this.db.hakAkses.create({
                    data: { uuid, role, createdAt: new Date() },
                    include: { roleRef: true },
                })
            )
        );
        return created;
    }

    public async deleteHakAkses(uuid: string, role: number) {
        const hak = await this.db.hakAkses.findFirst({
            where: { uuid, role },
        });

        if (!hak) return null;

        return await this.db.hakAkses.delete({
            where: { id: hak.id },
        });
    }

}

