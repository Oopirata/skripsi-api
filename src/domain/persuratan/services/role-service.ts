import db from "../../../infrastructure/database/db";

export async function getRoleByIdService(idRole: number){
    return await db.role.findUnique({
        where: {
            id: idRole
        },
        include: {
            HakAkses: true 
        }
    })
}

export async function getAllRolesService(){
    return await db.role.findMany({
        select: { id: true, nama: true },
        orderBy: { id: 'asc' }
    })
}