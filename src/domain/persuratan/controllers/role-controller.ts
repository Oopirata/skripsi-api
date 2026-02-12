import { createResponse, handleError } from "../../../utils/responseHelper";
import { getRoleByIdService, getAllRolesService } from "../services/role-service";

export async function getRoleByIdC(roleId: number, set: any){
    try {
        const result = await getRoleByIdService(roleId);
        return createResponse(200, "Success", result)
    } catch (err: any) {
        return handleError(err, set)
    }
}

export async function getAllRolesC(set: any){
    try {
        const result = await getAllRolesService();
        return createResponse(200, "Success", result)
    } catch (err: any) {
        return handleError(err, set)
    }
}