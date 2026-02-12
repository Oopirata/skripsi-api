//import minio
import { MinioService } from "../services/minio-service";

import { createResponse, handleError } from "../../../utils/responseHelper";

export class MinioController {
  private minioService: MinioService;

  constructor(
    minioService: MinioService) {

    //import minio
    this.minioService = minioService;
  }

  public async ensureBucket(set: any) {
    try {
      const result = await this.minioService.ensureBucket();
      console.log("ensureBucket =>", result);
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async listBucket(set: any) {
    try {
      console.log("call API listBucket =>");
      const result = await this.minioService.listBucket();
      return createResponse(200, "Success", result);
    } catch (err: any) {
      console.log("Error listBucket =>", err);
      return handleError(err, set);
    }
  }

  public async uploadFileGeneral(file: File, objectName: string, jenis_file: string = '',contentType: string | undefined, set: any, ) {
    try {
      const result = await this.minioService.uploadFileGeneral(file, objectName, jenis_file, contentType);
      console.log("uploadFile =>", result);
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getFileUrl(jenis_file: string, objectName: string, expiry: number = 24*60*60, set: any) {
    try {
      const result = await this.minioService.getPresignedUrl(jenis_file, objectName, expiry);
      console.log("getFileUrl =>", result);
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async deleteFile(jenis_file: string, objectName: string, set: any) {
    try {
      const result = await this.minioService.deleteFile(jenis_file, objectName);
      console.log("deleteFile =>", result);
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }
}
