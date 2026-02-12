import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

export function createResponse(
    statusCode: number,
    message: string,
    data?: any,
    set?: any,
    pagination?: {
        size: number,
        page: number,
        last_page: number,
        total: number,
    },
) {
    const isSuccess = statusCode < 400;
    if(set){
        set.status = statusCode;
    }
    if (isSuccess) {
        return {
            status: "Success",
            message,
            data,
            pagination,
        };
    } else {
        return {
            status: 'Failed',
            error: message,
        }
    }
};

export function handleError(err: any, set: any) {
    let errorMessage = err.message || "Internal Server Error";
    let statusCode = 500;

    if (err instanceof PrismaClientKnownRequestError) {
        errorMessage = `Database Error: ${err.code}`;
        statusCode = 500;
    } else if (err.code && typeof err.code === 'number') {
        statusCode = err.code;
    } else if (errorMessage) {
        if (errorMessage.includes('sudah') || errorMessage.includes('already')) {
            statusCode = 400;
        } else if (errorMessage.includes('tidak ditemukan') || errorMessage.includes('not found')) {
            statusCode = 404;
        } else {
            statusCode = 400;
        }
    }
    
    set.status = statusCode;
    return createResponse(statusCode, errorMessage);
}