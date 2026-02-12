import { Elysia } from 'elysia';
import { jwtPlugin } from '../../../utils/jwt';
import { console } from 'node:inspector';
import { MinioController } from '../../../domain/persuratan/controllers/minio-controller';
import { MinioService } from '../../../domain/persuratan/services/minio-service';   
import fs from 'fs';
import path from 'path';
import { Logger, loggerPlugin } from '../../../utils/logger';

export const minioRoutes = new Elysia()
  .use(jwtPlugin)
  .use(loggerPlugin)
  .derive(({ jwt }) => ({
    signToken: async (payload: any) => await jwt.sign(payload),
    verifyToken: async (token: string) => await jwt.verify(token)
  }))
  .get('/minio/ensure-bucket', async (context :any) => {
    const userCookie = context.cookie.auth?.value;

    if (!userCookie) {
      return { status: 403, body: { message: 'Missing auth token' } };
    }
    const tokenPayload = await context.verifyToken(userCookie);
    if (!tokenPayload) {
      return { status: 401, body: { message: 'Invalid auth token' } };
    }

    const minioService = new MinioService();
    const minioController = new MinioController(minioService);

    return await minioController.ensureBucket(context);
  })

  .get('/minio/list-bucket', async (context) => {
    const userCookie = context.cookie.auth?.value;

    if (!userCookie) {
      return { status: 403, body: { message: 'Missing auth token' } };
    } 
    const tokenPayload = await context.verifyToken(userCookie);     
    if (!tokenPayload) {
        return { status: 401, body: { message: 'Invalid auth token' } };
        }        
    const minioService = new MinioService();
    const minioController = new MinioController(minioService);
    
    return await minioController.listBucket(context.set);
  })

  .post('/minio/upload-file', async (context) => {
    const userCookie = context.cookie.auth?.value;

    if (!userCookie) {
      return { status: 403, body: { message: 'Missing auth token' } };
    } 
    const tokenPayload = await context.verifyToken(userCookie);     
    if (!tokenPayload) {
        return { status: 401, body: { message: 'Invalid auth token' } };
    }       
    const minioService = new MinioService(); 
    const minioController = new MinioController(minioService);

    //menggunakan form-data
    console.log("context.body =>", context.body);
    const body = context.body as { file?: File; jenis_file?: string };
    const file = body.file;
    if (!file) {
      return { status: 400, body: { message: 'File is required' } };
    }

    //upload ke minio
    const result = await minioController.uploadFileGeneral(
      file,
      file.name,
      body.jenis_file,
      file.type,
      context.set,
    );
    
    console.log("result =>", result);  
    return result;
  })

  .post('/minio/get-file', async (context) => {
    const userCookie = context.cookie.auth?.value;

    if (!userCookie) {
      return { status: 403, body: { message: 'Missing auth token' } };
    } 
    const tokenPayload = await context.verifyToken(userCookie);     
    if (!tokenPayload) {
        return { status: 401, body: { message: 'Invalid auth token' } };
        }       
    const minioService = new MinioService(); 
    const minioController = new MinioController(minioService);

    //menggunakan form-data
    console.log("context.query =>", context.body);
    // const body = context.body as { object_name?: string; jenis_file?: string; expiry?: string };
    const query = context.body as { object_name?: string; jenis_file?: string; expiry?: string };

    if (!query.object_name) {
      return { status: 400, query: { message: 'object_name is required' } };
    }

    //upload ke minio 
    const result = await minioController.getFileUrl(
      query.jenis_file || '',
      query.object_name,
      query.expiry ? parseInt(query.expiry) : 24*60*60,
      context.set,
    );
       
    if (!result) {
      return { status: 400, body: { success: false, message: 'Failed to get file' } };
    }

    
    // injection
    const final_result = process.env.BASE_URL + '/v2/ttd?filename=' + result.data;
    context.log(final_result)
    


    return {
      status: 200,
      body: {
        success: true,
        message: 'Generate URL successfully',
        data: final_result, // kalau masih perlu return info dari MinIO
      },
    };
    
  })

  .delete('/minio/delete-file', async (context) => {
    const userCookie = context.cookie.auth?.value;

    if (!userCookie) {
      return { status: 403, body: { message: 'Missing auth token' } };
    } 
    const tokenPayload = await context.verifyToken(userCookie);     
    if (!tokenPayload) {
        return { status: 401, body: { message: 'Invalid auth token' } };
        }       
    const minioService = new MinioService(); 
    const minioController = new MinioController(minioService);

    //menggunakan form-data
    console.log("context.body =>", context.body);
    // const body = context.body as { object_name?: string; jenis_file?: string; expiry?: string };
    const query = context.body as { object_name?: string; jenis_file?: string; };

    if (!query.object_name) {
      return { status: 400, query: { message: 'object_name is required' } };
    }

    //delete ke minio
    const result = await minioController.deleteFile(
      query.jenis_file || '',
      query.object_name,
      context.set,
    );
    
    if (!result) {
      return { status: 500, body: { success: false, message: 'Failed to delete file' } };
    }

    return {
      status: 200,
      body: {
        success: true,
        message: 'File deleted successfully',
        data: result, // kalau masih perlu return info dari MinIO
      },
    };
  });