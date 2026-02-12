import { Elysia } from "elysia";
import multer from "multer";
import path from "path";
import fs from "fs/promises";

const storage = multer.memoryStorage();

const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
  const allowedMimes = ["image/png", "image/jpeg", "image/jpg"];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only PNG and JPEG files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 1,
  },
});

export const fileUploadMiddleware = new Elysia()
  .derive(({ headers }) => {
    const uploadPath =
      process.env.SIGNATURE_UPLOAD_PATH || "uploads/signatures";
    return { uploadPath };
  })
  .onError(({ error, code }) => {
    const errorMessage =
      typeof error === "object" && error !== null && "message" in error
        ? (error as { message: string }).message
        : "";

    if (errorMessage.includes("Only PNG and JPEG")) {
      return {
        status: "Error",
        message: "Format file harus PNG atau JPEG",
        data: null,
      };
    }

    if (errorMessage.includes("File too large")) {
      return {
        status: "Error",
        message: "Ukuran file maksimal 2MB",
        data: null,
      };
    }

    if (errorMessage.includes("Too many files")) {
      return {
        status: "Error",
        message: "Hanya boleh upload 1 file",
        data: null,
      };
    }

    return {
      status: "Error",
      message: "Error processing file upload",
      data: null,
    };
  });

export class ImageValidator {
  static validateImage(file: Express.Multer.File): {
    isValid: boolean;
    message?: string;
  } {
    if (!file) {
      return { isValid: false, message: "File tidak ditemukan" };
    }

    const allowedMimes = ["image/png", "image/jpeg", "image/jpg"];
    if (!allowedMimes.includes(file.mimetype)) {
      return { isValid: false, message: "Format file harus PNG atau JPEG" };
    }

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      return { isValid: false, message: "Ukuran file maksimal 2MB" };
    }

    if (file.size === 0) {
      return { isValid: false, message: "File kosong" };
    }

    if (!file.originalname || file.originalname.length > 255) {
      return { isValid: false, message: "Nama file tidak valid" };
    }

    return { isValid: true };
  }

  static generateSafeFilename(
    originalName: string,
    userId: string,
    jabatan: string
  ): string {
    const timestamp = Date.now();
    const extension = path.extname(originalName).toLowerCase();
    const safeJabatan = jabatan.toLowerCase().replace(/[^a-z0-9]/g, "-");

    return `${userId}-${safeJabatan}-${timestamp}${extension}`;
  }

  static async validateImageDimensions(
    buffer: Buffer,
    options: {
      minWidth?: number;
      minHeight?: number;
      maxWidth?: number;
      maxHeight?: number;
    } = {}
  ): Promise<{
    isValid: boolean;
    message?: string;
    dimensions?: { width: number; height: number };
  }> {
    try {
      return {
        isValid: true,
        dimensions: { width: 0, height: 0 },
      };
    } catch (error) {
      return {
        isValid: false,
        message: "Gagal memproses gambar",
      };
    }
  }
}

export class FileUtils {
  static async ensureDirectoryExists(dirPath: string): Promise<void> {
    try {
      await fs.access(dirPath);
    } catch {
      await fs.mkdir(dirPath, { recursive: true });
    }
  }

  static async saveFile(buffer: Buffer, filePath: string): Promise<void> {
    await this.ensureDirectoryExists(path.dirname(filePath));
    await fs.writeFile(filePath, buffer);
  }

  static async deleteFile(filePath: string): Promise<boolean> {
    try {
      await fs.unlink(filePath);
      return true;
    } catch (error) {
      console.warn(`Could not delete file ${filePath}:`, error);
      return false;
    }
  }

  static async fileExists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  static async getFileSize(filePath: string): Promise<number | null> {
    try {
      const stats = await fs.stat(filePath);
      return stats.size;
    } catch {
      return null;
    }
  }

  static generateUniqueFilename(
    originalName: string,
    prefix: string = ""
  ): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    const extension = path.extname(originalName);
    const baseName = path.basename(originalName, extension);

    return `${prefix}${baseName}-${timestamp}-${random}${extension}`;
  }
}

export const SIGNATURE_CONFIG = {
  MAX_FILE_SIZE: 2 * 1024 * 1024,
  ALLOWED_MIME_TYPES: ["image/png", "image/jpeg", "image/jpg"],
  ALLOWED_EXTENSIONS: [".png", ".jpg", ".jpeg"],
  DEFAULT_UPLOAD_PATH: "uploads/signatures",
  MAX_FILENAME_LENGTH: 255,
  MIN_WIDTH: 100,
  MIN_HEIGHT: 50,
  MAX_WIDTH: 1000,
  MAX_HEIGHT: 500,
  JPEG_QUALITY: 90,
  PNG_COMPRESSION: 6,
} as const;

export default fileUploadMiddleware;
