import SignatureService from "../services/signature-service";

export class SignatureController {
  /**
   * ✅ GET /signatures/available-roles
   * Get available roles untuk user yang bisa buat signature
   */
  async getAvailableRoles({ user, set }) {
    try {
      const availableRoles = await SignatureService.getAvailableRoles(
        user.uuid
      );

      return {
        status: "Success",
        message: "Available roles berhasil diambil",
        data: availableRoles,
      };
    } catch (error: any) {
      console.error("❌ Get available roles error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengambil available roles",
        data: null,
      };
    }
  }

  /**
   * ✅ SIMPLIFIED: POST /signatures/upload
   * Upload signature baru untuk user (using role selection)
   */
  async uploadSignature({ user, body, set }) {
    try {
      console.log("🔍 Upload signature request received");
      console.log("User:", { uuid: user.uuid, roles: user.role });
      console.log("Body keys:", Object.keys(body));

      // ✅ SIMPLIFIED: Only validate jabatan (from role selection)
      if (!body.jabatan) {
        console.log("❌ Missing required field: jabatan");
        set.status = 400;
        return {
          status: "Error",
          message: "jabatan wajib dipilih",
          data: null,
        };
      }

      // Validate file
      const file = body.signature_file;
      if (!file) {
        console.log("❌ No file provided");
        set.status = 400;
        return {
          status: "Error",
          message: "File signature wajib diupload",
          data: null,
        };
      }

      // ✅ Convert Elysia File to Buffer (same as before)
      let fileBuffer;
      let fileName = file.name || "signature.png";
      let mimeType = file.type || "image/png";

      try {
        if (file.arrayBuffer) {
          const arrayBuffer = await file.arrayBuffer();
          fileBuffer = Buffer.from(arrayBuffer);
        } else if (file.stream) {
          const stream = file.stream();
          const chunks = [];
          const reader = stream.getReader();

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
          }

          fileBuffer = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
        } else {
          throw new Error("Cannot read file data");
        }

        console.log("✅ File buffer created:", {
          bufferLength: fileBuffer.length,
          fileName,
          mimeType,
        });
      } catch (bufferError) {
        console.error("❌ Error creating buffer:", bufferError);
        set.status = 400;
        return {
          status: "Error",
          message: "Gagal membaca file data",
          data: null,
        };
      }

      // ✅ Create compatible file object
      const compatibleFile = {
        originalname: fileName,
        mimetype: mimeType,
        size: file.size,
        buffer: fileBuffer,
      };

      // Validate file
      const validation = SignatureService.validateSignatureFile(compatibleFile);
      if (!validation.isValid) {
        console.log("❌ File validation failed:", validation.message);
        set.status = 400;
        return {
          status: "Error",
          message: validation.message,
          data: null,
        };
      }

      console.log("✅ File validation passed, creating signature...");

      // ✅ SIMPLIFIED: Only pass uuid_user, jabatan, dan file
      const signature = await SignatureService.createSignature({
        uuid_user: user.uuid,
        jabatan: body.jabatan, // From role selection dropdown
        signature_file: compatibleFile,
      });

      console.log("✅ Signature created successfully:", signature.id);

      return {
        status: "Success",
        message: `Signature untuk jabatan "${body.jabatan}" berhasil diupload`,
        data: signature,
      };
    } catch (error: any) {
      console.error("❌ Upload signature error:", error);

      // ✅ Better error messages
      let errorMessage = "Gagal mengupload signature";
      if (error.message.includes("tidak tersedia untuk user")) {
        errorMessage = error.message;
      } else if (error.message.includes("sudah ada")) {
        errorMessage = error.message;
      }

      set.status = 500;
      return {
        status: "Error",
        message: errorMessage,
        data: null,
        debug:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      };
    }
  }

  /**
   * ✅ GET /signatures/my-signatures
   * Get semua signatures milik user yang sedang login (with user data)
   */
  async getMySignatures({ user, set }) {
    try {
      const signatures = await SignatureService.getUserSignatures(user.uuid);

      return {
        status: "Success",
        message: "Signatures berhasil diambil",
        data: signatures,
      };
    } catch (error: any) {
      console.error("❌ Get my signatures error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengambil signatures",
        data: null,
      };
    }
  }

  /**
   * ✅ GET /signatures/:id
   * Get signature by ID (dengan ownership validation)
   */
  async getSignatureById({ user, params: { id }, set }) {
    try {
      const signatureId = parseInt(id);

      if (isNaN(signatureId)) {
        set.status = 400;
        return {
          status: "Error",
          message: "ID signature tidak valid",
          data: null,
        };
      }

      const signature = await SignatureService.getSignatureById(signatureId);

      if (!signature) {
        set.status = 404;
        return {
          status: "Error",
          message: "Signature tidak ditemukan",
          data: null,
        };
      }

      // Check ownership (unless admin)
      if (
        signature.uuid_user !== user.uuid &&
        !user.role.includes("superadmin")
      ) {
        set.status = 403;
        return {
          status: "Error",
          message: "Anda tidak memiliki akses ke signature ini",
          data: null,
        };
      }

      return {
        status: "Success",
        message: "Signature berhasil diambil",
        data: signature,
      };
    } catch (error: any) {
      console.error("❌ Get signature by ID error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengambil signature",
        data: null,
      };
    }
  }

  /**
   * ✅ SIMPLIFIED: PUT /signatures/:id
   * Update signature metadata (only status now)
   */
  async updateSignature({ user, params: { id }, body, set }) {
    try {
      const signatureId = parseInt(id);

      if (isNaN(signatureId)) {
        set.status = 400;
        return {
          status: "Error",
          message: "ID signature tidak valid",
          data: null,
        };
      }

      // ✅ Only allow is_active updates
      const updateData = {
        is_active: body.is_active,
      };

      const updatedSignature = await SignatureService.updateSignature(
        signatureId,
        user.uuid,
        updateData
      );

      return {
        status: "Success",
        message: "Status signature berhasil diupdate",
        data: updatedSignature,
      };
    } catch (error: any) {
      console.error("❌ Update signature error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengupdate signature",
        data: null,
      };
    }
  }

  /**
   * ✅ PUT /signatures/:id/toggle-status
   * Activate/deactivate signature
   */
  async toggleSignatureStatus({ user, params: { id }, set }) {
    try {
      const signatureId = parseInt(id);

      if (isNaN(signatureId)) {
        set.status = 400;
        return {
          status: "Error",
          message: "ID signature tidak valid",
          data: null,
        };
      }

      const updatedSignature = await SignatureService.toggleSignatureStatus(
        signatureId,
        user.uuid
      );

      return {
        status: "Success",
        message: `Signature berhasil ${
          updatedSignature.is_active ? "diaktifkan" : "dinonaktifkan"
        }`,
        data: updatedSignature,
      };
    } catch (error: any) {
      console.error("❌ Toggle signature status error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengubah status signature",
        data: null,
      };
    }
  }

  /**
   * ✅ DELETE /signatures/:id
   * Delete signature (dengan validation usage)
   */
  async deleteSignature({ user, params: { id }, set }) {
    try {
      const signatureId = parseInt(id);

      if (isNaN(signatureId)) {
        set.status = 400;
        return {
          status: "Error",
          message: "ID signature tidak valid",
          data: null,
        };
      }

      await SignatureService.deleteSignature(signatureId, user.uuid);

      return {
        status: "Success",
        message: "Signature berhasil dihapus",
        data: { deleted_id: signatureId },
      };
    } catch (error: any) {
      console.error("❌ Delete signature error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal menghapus signature",
        data: null,
      };
    }
  }

  /**
   * ✅ GET /signatures/active/:jabatan
   * Get active signature untuk user dan jabatan tertentu
   */
  async getActiveSignature({ user, params: { jabatan }, set }) {
    try {
      if (!jabatan) {
        set.status = 400;
        return {
          status: "Error",
          message: "Jabatan tidak boleh kosong",
          data: null,
        };
      }

      // ✅ Decode dan normalize jabatan
      const decodedJabatan = decodeURIComponent(jabatan);

      const signature = await SignatureService.getActiveSignature(
        user.uuid,
        decodedJabatan
      );

      if (!signature) {
        set.status = 404;
        return {
          status: "Error",
          message: `Tidak ada signature aktif untuk jabatan "${decodedJabatan}"`,
          data: null,
        };
      }

      return {
        status: "Success",
        message: "Active signature berhasil diambil",
        data: signature,
      };
    } catch (error: any) {
      console.error("❌ Get active signature error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengambil active signature",
        data: null,
      };
    }
  }

  /**
   * ✅ GET /signatures/admin/role/:jabatan (Admin only)
   * Get semua signatures untuk jabatan tertentu
   */
  async getSignaturesByRole({ user, params: { jabatan }, set }) {
    try {
      // Check admin access
      if (
        !user.role.includes("superadmin") &&
        !user.role.includes("admin departemen")
      ) {
        set.status = 403;
        return {
          status: "Error",
          message: "Akses ditolak - diperlukan role admin",
          data: null,
        };
      }

      if (!jabatan) {
        set.status = 400;
        return {
          status: "Error",
          message: "Jabatan tidak boleh kosong",
          data: null,
        };
      }

      const signatures = await SignatureService.getSignaturesForRole(jabatan);

      return {
        status: "Success",
        message: `Signatures untuk jabatan ${jabatan} berhasil diambil`,
        data: signatures,
      };
    } catch (error: any) {
      console.error("❌ Get signatures by role error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal mengambil signatures by role",
        data: null,
      };
    }
  }

  /**
   * ✅ POST /signatures/admin/cleanup (Admin only)
   * Cleanup unused signature files
   */
  async cleanupSignatures({ user, set }) {
    try {
      // Check admin access
      if (!user.role.includes("superadmin")) {
        set.status = 403;
        return {
          status: "Error",
          message: "Akses ditolak - diperlukan role superadmin",
          data: null,
        };
      }

      const result = await SignatureService.cleanupUnusedSignatures();

      return {
        status: "Success",
        message: "Cleanup signatures berhasil",
        data: result,
      };
    } catch (error: any) {
      console.error("❌ Cleanup signatures error:", error);
      set.status = 500;
      return {
        status: "Error",
        message: error.message || "Gagal melakukan cleanup signatures",
        data: null,
      };
    }
  }
}
