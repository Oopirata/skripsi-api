import { PrismaClient, User, Progress } from "@prisma/client";
import fs from "fs/promises";
import path from "path";

// Reinitialize Prisma dengan explicit types
const prisma = new PrismaClient();

const db = prisma as PrismaClient & {
  tandaTangan: {
    findMany: any;
    findFirst: any;
    findUnique: any;
    create: any;
    update: any;
    count: any;
  };
};

export interface CompatibleFileObject {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

// ✅ SIMPLIFIED: Remove manual input fields
export interface CreateSignatureData {
  uuid_user: string;
  jabatan: string; // From role selection
  signature_file: CompatibleFileObject;
}

export interface UpdateSignatureData {
  is_active?: boolean;
  // Remove nama_lengkap and jabatan - get from relations
}

export interface SignatureResponse {
  id: number;
  uuid_user: string;
  jabatan: string;
  signature_url: string;
  is_active: boolean;
  createdAt: Date;
  updatedAt: Date | null;
  // ✅ Include related data
  user?: {
    name: string;
    email: string;
  };
}

class SignatureService {
  private readonly uploadPath =
    process.env.SIGNATURE_UPLOAD_PATH || "uploads/signatures";
  private readonly baseUrl = process.env.BASE_URL || "http://localhost:3077";

  /**
   * ✅ GET USER WITH ROLES: Helper function to get user data with roles
   */
  async getUserWithRoles(uuid_user: string) {
    const user = await db.user.findUnique({
      where: { uuid: uuid_user, deletedAt: null },
      include: {
        HakAkses: {
          where: { deletedAt: null },
          include: {
            roleRef: true,
          },
        },
        Pegawai: true,
      },
    });

    if (!user) {
      throw new Error("User tidak ditemukan");
    }

    // ✅ Get available roles untuk signature
    const availableRoles = user.HakAkses.map((hakAkses) =>
      hakAkses.roleRef.nama.toLowerCase()
    ).filter((roleName) =>
      [
        "dosen pembimbing",
        "dekan",
        "wakil dekan 1",
        "wakil dekan 2",
        "supervisor akademik",
        "petugas akademik",
        "admin departemen",
        "superadmin",
      ].includes(roleName)
    );

    return {
      user,
      availableRoles,
    };
  }

  /**
   * ✅ CREATE: Upload dan simpan signature baru (using relations)
   */
  async createSignature(data: CreateSignatureData): Promise<SignatureResponse> {
    try {
      console.log("🔍 Creating signature with data:", {
        uuid_user: data.uuid_user,
        jabatan: data.jabatan,
        fileSize: data.signature_file.size,
      });

      // 1. Get user with roles
      const { user, availableRoles } = await this.getUserWithRoles(
        data.uuid_user
      );

      // 2. Validate jabatan is in user's available roles
      const normalizedJabatan = data.jabatan.toLowerCase().trim();
      if (!availableRoles.includes(normalizedJabatan)) {
        throw new Error(
          `Jabatan "${
            data.jabatan
          }" tidak tersedia untuk user ini. Available roles: ${availableRoles.join(
            ", "
          )}`
        );
      }

      // 3. Check if signature already exists for this jabatan
      const existingSignature = await db.tandaTangan.findFirst({
        where: {
          uuid_user: data.uuid_user,
          jabatan: normalizedJabatan,
          deletedAt: null,
        },
      });

      if (existingSignature) {
        throw new Error(
          `Signature untuk jabatan ${data.jabatan} sudah ada. Gunakan update jika ingin mengubah.`
        );
      }

      // 4. Generate filename dan save file
      const fileExtension = path.extname(data.signature_file.originalname);
      const filename = `${data.uuid_user}-${normalizedJabatan.replace(
        /\s+/g,
        "-"
      )}-${Date.now()}${fileExtension}`;
      const filePath = path.join(this.uploadPath, filename);

      // Ensure upload directory exists
      await fs.mkdir(path.dirname(filePath), { recursive: true });

      // ✅ Save file using buffer
      await fs.writeFile(filePath, data.signature_file.buffer);

      // 5. Create signature record (without nama_lengkap - get from User relation)
      const signature = await db.tandaTangan.create({
        data: {
          uuid_user: data.uuid_user,
          jabatan: normalizedJabatan,
          signature_url: `${this.baseUrl}/${this.uploadPath}/${filename}`,
          is_active: true,
          createdAt: new Date(),
        },
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });

      console.log(
        `✅ Signature created for user ${user.name} (${data.uuid_user}), jabatan: ${data.jabatan}`
      );

      return signature;
    } catch (error) {
      console.error("❌ Error creating signature:", error);
      throw error;
    }
  }

  /**
   * ✅ READ: Get signatures milik user tertentu (with user data)
   */
  async getUserSignatures(uuid_user: string): Promise<SignatureResponse[]> {
    try {
      const signatures = await db.tandaTangan.findMany({
        where: {
          uuid_user,
          deletedAt: null,
        },
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return signatures;
    } catch (error) {
      console.error("❌ Error fetching user signatures:", error);
      throw error;
    }
  }

  /**
   * ✅ READ: Get signature by ID (with user data)
   */
  async getSignatureById(id: number): Promise<SignatureResponse | null> {
    try {
      const signature = await db.tandaTangan.findFirst({
        where: { id, deletedAt: null },
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });
      return signature;
    } catch (error) {
      console.error("❌ Error fetching signature by ID:", error);
      throw error;
    }
  }

  /**
   * ✅ READ: Get active signature untuk user + jabatan tertentu
   */
  async getActiveSignature(
    uuid_user: string,
    jabatan: string
  ): Promise<SignatureResponse | null> {
    try {
      const normalizedJabatan = jabatan.toLowerCase().trim();

      const signature = await db.tandaTangan.findFirst({
        where: {
          uuid_user,
          jabatan: normalizedJabatan,
          is_active: true,
          deletedAt: null,
        },
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });

      console.log("🔍 Active signature search:", {
        uuid_user,
        originalJabatan: jabatan,
        normalizedJabatan,
        found: !!signature,
      });

      return signature;
    } catch (error) {
      console.error("❌ Error fetching active signature:", error);
      throw error;
    }
  }

  /**
   * ✅ UPDATE: Update signature data (simplified - only status)
   */
  async updateSignature(
    id: number,
    uuid_user: string,
    data: UpdateSignatureData
  ): Promise<SignatureResponse> {
    try {
      // 1. Verify ownership
      const existingSignature = await db.tandaTangan.findFirst({
        where: {
          id,
          uuid_user,
          deletedAt: null,
        },
      });

      if (!existingSignature) {
        throw new Error(
          "Signature tidak ditemukan atau Anda tidak memiliki akses"
        );
      }

      // 2. Update signature (only allow is_active changes)
      const updatedSignature = await db.tandaTangan.update({
        where: { id },
        data: {
          is_active: data.is_active,
          updatedAt: new Date(),
        },
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });

      console.log(`✅ Signature ${id} updated by user ${uuid_user}`);
      return updatedSignature;
    } catch (error) {
      console.error("❌ Error updating signature:", error);
      throw error;
    }
  }

  /**
   * ✅ TOGGLE STATUS: Same as before
   */
  async toggleSignatureStatus(
    id: number,
    uuid_user: string
  ): Promise<SignatureResponse> {
    try {
      const signature = await this.getSignatureById(id);

      if (!signature || signature.uuid_user !== uuid_user) {
        throw new Error(
          "Signature tidak ditemukan atau Anda tidak memiliki akses"
        );
      }

      const updatedSignature = await db.tandaTangan.update({
        where: { id },
        data: {
          is_active: !signature.is_active,
          updatedAt: new Date(),
        },
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      });

      console.log(
        `✅ Signature ${id} status toggled to: ${updatedSignature.is_active}`
      );
      return updatedSignature;
    } catch (error) {
      console.error("❌ Error toggling signature status:", error);
      throw error;
    }
  }

  /**
   * ✅ DELETE: Same as before
   */
  async deleteSignature(id: number, uuid_user: string): Promise<boolean> {
    try {
      // 1. Verify ownership
      const signature = await db.tandaTangan.findFirst({
        where: {
          id,
          uuid_user,
          deletedAt: null,
        },
      });

      if (!signature) {
        throw new Error(
          "Signature tidak ditemukan atau Anda tidak memiliki akses"
        );
      }

      // 2. Check if signature is being used in any progress
      const usageCount = await db.progress.count({
        where: {
          signature_id: id,
          deletedAt: null,
        },
      });

      if (usageCount > 0) {
        throw new Error(
          `Signature tidak dapat dihapus karena sedang digunakan dalam ${usageCount} approval`
        );
      }

      // 3. Soft delete
      await db.tandaTangan.update({
        where: { id },
        data: {
          deletedAt: new Date(),
          is_active: false,
        },
      });

      // 4. Optionally delete physical file
      try {
        const fileName = signature.signature_url.split("/").pop();
        if (fileName) {
          const filePath = path.join(this.uploadPath, fileName);
          await fs.unlink(filePath);
          console.log(`✅ Physical signature file deleted: ${fileName}`);
        }
      } catch (fileError) {
        console.warn("⚠️ Could not delete physical file:", fileError);
      }

      console.log(`✅ Signature ${id} deleted by user ${uuid_user}`);
      return true;
    } catch (error) {
      console.error("❌ Error deleting signature:", error);
      throw error;
    }
  }

  /**
   * ✅ UTILITY: Get signatures untuk dropdown (admin purposes)
   */
  async getSignaturesForRole(jabatan: string): Promise<
    Array<{
      id: number;
      signature_url: string;
      uuid_user: string;
      user: {
        name: string;
        email: string;
      };
    }>
  > {
    try {
      const normalizedJabatan = jabatan.toLowerCase().trim();

      console.log("🔍 Fetching signatures for role:", normalizedJabatan);

      const signatures = await db.tandaTangan.findMany({
        where: {
          jabatan: normalizedJabatan,
          is_active: true,
          deletedAt: null,
        },
        select: {
          id: true,
          signature_url: true,
          uuid_user: true,
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          user: {
            name: "asc",
          },
        },
      });

      return signatures;
    } catch (error) {
      console.error("❌ Error fetching signatures for role:", error);
      throw error;
    }
  }

  /**
   * ✅ NEW: Get available roles for user
   */
  async getAvailableRoles(uuid_user: string): Promise<string[]> {
    try {
      const { availableRoles } = await this.getUserWithRoles(uuid_user);
      return availableRoles;
    } catch (error) {
      console.error("❌ Error fetching available roles:", error);
      throw error;
    }
  }

  /**
   * ✅ VALIDATION: Same as before
   */
  validateSignatureFile(file: CompatibleFileObject): {
    isValid: boolean;
    message?: string;
  } {
    // Check if file exists
    if (!file) {
      return {
        isValid: false,
        message: "File tidak ditemukan",
      };
    }

    // Check file type
    const allowedMimes = ["image/png", "image/jpeg", "image/jpg"];
    if (!allowedMimes.includes(file.mimetype.toLowerCase())) {
      const filename = file.originalname || "";
      const extension = filename.toLowerCase().split(".").pop() || "";
      const allowedExtensions = ["png", "jpg", "jpeg"];

      if (!allowedExtensions.includes(extension)) {
        return {
          isValid: false,
          message: `Format file harus PNG atau JPEG. Detected: ${file.mimetype}`,
        };
      }
    }

    // Check file size (max 2MB)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      return {
        isValid: false,
        message: `Ukuran file maksimal 2MB. File size: ${Math.round(
          file.size / 1024
        )} KB`,
      };
    }

    // Check if file has content
    if (file.size === 0) {
      return {
        isValid: false,
        message: "File kosong",
      };
    }

    // Check buffer exists
    if (!file.buffer || file.buffer.length === 0) {
      return {
        isValid: false,
        message: "File data tidak dapat dibaca",
      };
    }

    return { isValid: true };
  }

  /**
   * ✅ CLEANUP: Same as before
   */
  async cleanupUnusedSignatures(): Promise<{
    deleted: number;
    errors: string[];
  }> {
    try {
      const deletedSignatures = await db.tandaTangan.findMany({
        where: {
          deletedAt: { not: null },
          updatedAt: { lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
        },
      });

      let deletedCount = 0;
      const errors: string[] = [];

      for (const signature of deletedSignatures) {
        try {
          const fileName = signature.signature_url.split("/").pop();
          if (fileName) {
            const filePath = path.join(this.uploadPath, fileName);
            await fs.unlink(filePath);
            deletedCount++;
          }
        } catch (error) {
          errors.push(
            `Failed to delete file for signature ${signature.id}: ${error}`
          );
        }
      }

      console.log(
        `🗑️ Cleanup completed: ${deletedCount} files deleted, ${errors.length} errors`
      );
      return { deleted: deletedCount, errors };
    } catch (error) {
      console.error("❌ Error during cleanup:", error);
      throw error;
    }
  }
}

export default new SignatureService();
