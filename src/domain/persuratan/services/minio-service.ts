import { Client, ItemBucketMetadata } from "minio";
import fs from 'fs';
import path from 'path';
import { Logger, WithAsyncLogging } from "../../../utils/logger";

export class MinioService {
  private static client: Client = new Client({
    // endPoint: process.env.MINIO_ENDPOINT || '',
    endPoint: '10.137.58.102',
    port: 9000,
    // port: process.env.MINIO_PORT ? parseInt(process.env.MINIO_PORT) : 9000,
    useSSL: false, //process.env.MINIO_USE_SSL == 'true' ? true : false,
    accessKey: process.env.MINIO_ACCESS_KEY || '',
    secretKey: process.env.MINIO_SECRET_KEY || '',
    region: process.env.MINIO_REGION || '',
  });
  private static bucketName: string = process.env.MINIO_BUCKET_NAME || 'persuratan-dev';


  private generateUniqueFileNameWithTimestamp(originalName: string): string {
    const timestamp = new Date().toISOString().replace(/[:.-]/g, '');
    const [name, extension] = originalName.replace(/\s+/g, '_').split(/\.(?=[^.]+$)/);
    return `${name}_${timestamp}.${extension}`;
  }

  async init() {
    // Pastikan bucket ada saat inisialisasi
    console.log("MinioService init...");
    await this.ensureBucket();
  }

  /** Pastikan bucket ada */
  async ensureBucket(): Promise<any> {
    const exists = await MinioService.client.bucketExists(MinioService.bucketName);

    if (!exists) {
      await MinioService.client.makeBucket(MinioService.bucketName, MinioService.client.region);
      console.log(`✅ Bucket "${MinioService.bucketName}" dibuat.`);
      return `✅ Bucket "${MinioService.bucketName}" dibuat.`;
    } else {
      return `✅ Bucket "${MinioService.bucketName}" sudah ada.`;
    }
  }

  /** List bucket */
  async listBucket(): Promise<any[]> {
    try {
      const buckets = await MinioService.client.listBuckets();
      if (buckets) {
        console.log(`✅ List Bucket:`, buckets);
        return buckets;
      }
      return [];
    } catch (err) {
      console.error("Error listing buckets:", err);
      return [];
    }
  }

  /** Upload file secara general */
  async uploadFileGeneral(file: File, objectName: string, jenis_file: string, contentType?: string): Promise<string> {
    console.log("uploadFile =>", file, objectName, contentType);
    // Pastikan bucket ada
    await this.ensureBucket();

    // buat jenis_file
    const uploadDir = "./uploads";
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    //replcae spasi di nama file
    const nameReplace = this.generateUniqueFileNameWithTimestamp(objectName);
    console.log("nameReplace =>", nameReplace);

    // simpan file ke lokal
    const tempFilePath = path.join(uploadDir, file.name);
    const fileBuffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(tempFilePath, fileBuffer);

    //cek jenis file
    let folderBucket = jenis_file || "";
    if (jenis_file == "lampiran") {
      folderBucket = "lampiran/";
    } else if (jenis_file == "signature") {
      folderBucket = "signature/";
    } else {
      folderBucket = "";
    }
    console.log("folderBucket =>", folderBucket);

    // Upload ke MinIO
    await MinioService.client.fPutObject(
      MinioService.bucketName,
      folderBucket + nameReplace,
      tempFilePath,
      { "Content-Type": contentType || "application/octet-stream" }
    );

    //hapus file temp
    fs.unlinkSync(tempFilePath);

    const url = await MinioService.client.presignedUrl("GET", MinioService.bucketName, folderBucket + nameReplace, 7 * 24 * 60 * 60);

    console.log(`🔗 URL MinIO: ${url}`);

    return url;
  }

  /** Upload file secara general */
  async uploadFile(file: File, category_file: string, contentType?: string): Promise<{ url: string, nameReplace: string }> {
    console.log("=== MINIO UPLOAD DEBUG ===");
    console.log("1. File received:", {
      name: file?.name,
      type: file?.type,
      size: file?.size
    });
    console.log("2. Category:", category_file);

    try {
      // Buat upload directory
      const uploadDir = "./uploads";
      console.log("3. Checking upload dir:", uploadDir);

      if (!fs.existsSync(uploadDir)) {
        console.log("Creating upload directory...");
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const nameReplace = this.generateUniqueFileNameWithTimestamp(file.name);
      console.log("4. Generated filename:", nameReplace);

      // Simpan file ke lokal
      const tempFilePath = path.join(uploadDir, file.name);
      console.log("5. Temp file path:", tempFilePath);

      const fileBuffer = Buffer.from(await file.arrayBuffer());
      console.log("6. File buffer size:", fileBuffer.length);

      fs.writeFileSync(tempFilePath, fileBuffer);
      console.log("7. ✅ File written to disk");

      // Upload ke MinIO
      console.log("8. Uploading to Minio...");
      console.log("   - Bucket:", MinioService.bucketName);
      console.log("   - Object:", category_file + nameReplace);

      await MinioService.client.fPutObject(
        MinioService.bucketName,
        category_file + nameReplace,
        tempFilePath,
        { "Content-Type": contentType || "application/octet-stream" }
      );
      console.log("9. ✅ Uploaded to Minio");

      // Hapus file temp
      fs.unlinkSync(tempFilePath);
      console.log("10. ✅ Temp file deleted");

      // Generate presigned URL
      const url = await MinioService.client.presignedUrl(
        "GET",
        MinioService.bucketName,
        category_file + nameReplace,
        7 * 24 * 60 * 60
      );
      console.log("11. ✅ Presigned URL generated:", url);

      return { url, nameReplace };

    } catch (error) {
      console.error("❌ MINIO ERROR:");
      if (error instanceof Error) {
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
        throw new Error(`Minio upload failed: ${error.message}`);
      } else {
        console.error("Unknown error:", error);
        throw new Error(`Minio upload failed: ${String(error)}`);
      }
    }
  }

  /** Download file ke path lokal */
  async downloadFile(objectName: string, downloadPath: string): Promise<void> {
    await MinioService.client.fGetObject(MinioService.bucketName, objectName, downloadPath);
    console.log(`✅ File ${objectName} berhasil diunduh ke ${downloadPath}`);
  }

  /** Generate presigned URL */
  async getPresignedUrl(jenis_file: string, objectName: string, expirySeconds: number): Promise<string> {

    let folderBucket = "";
    if (jenis_file == "lampiran") {
      folderBucket = "lampiran/";
    } else if (jenis_file == "signature") {
      folderBucket = "signature/";
    } else {
      folderBucket = "";
    }
    console.log("folderBucket =>", folderBucket + objectName);

    const url = await MinioService.client.presignedUrl("GET", MinioService.bucketName, folderBucket + objectName, expirySeconds);
    return url;
  }

  /** List semua object di bucket */
  async listObjects(prefix = ""): Promise<string[]> {
    return new Promise((resolve, reject) => {
      const objects: string[] = [];
      const stream = MinioService.client.listObjects(MinioService.bucketName, prefix, true);

      stream.on("data", (obj: ItemBucketMetadata) => {
        objects.push(obj.name);
      });

      stream.on("end", () => resolve(objects));
      stream.on("error", (err: any) => reject(err));
    });
  }

  async deleteFile(jenis_file: string, objectName: string) {

    let folderBucket = "";
    if (jenis_file == "lampiran") {
      folderBucket = "lampiran/";
    } else if (jenis_file == "signature") {
      folderBucket = "signature/";
    } else {
      folderBucket = "";
    }
    console.log("folderBucket =>", folderBucket + objectName);

    const result = await MinioService.client.removeObject(MinioService.bucketName, folderBucket + objectName);
    console.log(result);
    return result;
  }

  @WithAsyncLogging()
  public static async getFileStream(location: string) {
    try {

      // Get file stat to get metadata (content type, size, etc.)
      const stat = await MinioService.client.statObject(MinioService.bucketName, location);

      // Get stream
      const stream = await MinioService.client.getObject(MinioService.bucketName, location);

      return { stat, stream }
    } catch (err) {
      Logger.Log(err)
      throw err;
    }
  }

}
