import { PrismaClient, Role, User } from "@prisma/client";

export class UserService {
    constructor(private readonly db: PrismaClient) {}

    public async getUserByEmail(email: string): Promise<User | null> {
        return await this.db.user.findUnique({
            where: {
                email: email
            }
        });
    }

    public async getUserByUUID(uuid: string): Promise<User | null> {
        return await this.db.user.findUnique({
            where: {
                uuid: uuid
            }
        });
    }

    public async createUser(data: {
        uuid: string,
        name: string,
        email: string,
        password: string,
        createdAt: Date,
        updatedAt: Date,
    }): Promise<User> {
        return await this.db.user.create({ data: data });
    }

    public async updateUser(uuid: string, data: {
        name?: string,
        email?: string,
        updatedAt: Date,
    }): Promise<User> {
        return await this.db.user.update({
            where: { uuid: uuid },
            data: data
        });
    }

    public async deleteUser(uuid: string) {
        return await this.db.user.delete({
            where: { uuid: uuid },
        });
    }
}

