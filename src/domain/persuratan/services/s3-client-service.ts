// src/services/gcsUploadService.ts
import { Storage } from '@google-cloud/storage';

interface FileUploadResponse {
    success: boolean;
    fileName: string;
    size: number;
    location: string;
}

export class GCSUploadService {
    private storage: Storage;
    private readonly bucketName: string;
    private readonly chunkSize = 5 * 1024 * 1024; // 5MB chunks

    constructor() {
        if (!process.env.GCLOUD_PROJECT_ID) {
            throw new Error('Missing required GCS credentials');
        }

        this.bucketName = "ta_persuratan_fsm";
        this.storage = new Storage({
            projectId: process.env.GCLOUD_PROJECT_ID,
            keyFilename: process.env.GCLOUD_KEY_FILE
        });
    }

    private generateUniqueFileNameWithTimestamp(originalName: string): string {
        const timestamp = new Date().toISOString().replace(/[:.-]/g, '');
        const [name, extension] = originalName.split(/\.(?=[^.]+$)/);
        return `${name}_${timestamp}.${extension}`;
    }

    public async uploadFile(
        file: File,
        prefix: string = '',
        onProgress?: (progress: number) => void
    ): Promise<FileUploadResponse> {
        try {
            const fileName = this.generateUniqueFileNameWithTimestamp(file.name);
            const fullPath = prefix ? `${prefix}/${fileName}` : fileName;
            const fileBuffer = await file.arrayBuffer();
            const buffer = Buffer.from(fileBuffer);

            const bucket = this.storage.bucket(this.bucketName);
            const blob = bucket.file(fullPath);

            // Create a write stream with resumable upload
            const blobStream = blob.createWriteStream({
                resumable: true,
                chunkSize: this.chunkSize,
                metadata: {
                    contentType: file.type,
                }
            });

            let uploadedBytes = 0;
            const totalBytes = buffer.length;

            // Handle upload progress
            blobStream.on('progress', (progress) => {
                uploadedBytes = progress.bytesWritten;
                const percentage = (uploadedBytes / totalBytes) * 100;
                onProgress?.(percentage);
            });

            // Upload the file
            await new Promise((resolve, reject) => {
                blobStream.on('finish', resolve);
                blobStream.on('error', reject);
                blobStream.end(buffer);
            });

            // Make the file public (if needed)
            await blob.makePublic();

            return {
                success: true,
                fileName: fullPath,
                size: buffer.length,
                location: `https://storage.googleapis.com/${this.bucketName}/${fullPath}`
            };
        } catch (error) {
            console.error('Upload error:', error);
            throw error;
        }
    }

    public async deleteFile(fileName: string): Promise<void> {
        try {
            const bucket = this.storage.bucket(this.bucketName);
            const file = bucket.file(fileName);
            await file.delete();
        } catch (error) {
            console.error('Delete error:', error);
            throw error;
        }
    }
}