import { PrismaClient, Status, SuratKeluar } from "@prisma/client";
import { Json } from "aws-sdk/clients/robomaker";

// Add this import or define createResponse if it's a utility function in your project
import { createResponse } from "../../../utils/responseHelper"; // Adjust the path as needed

export class SuratKeluarService {
  constructor(private readonly db: PrismaClient) {}

  async create(data: {
    nomor_surat: string;
    lampiran?: string;
    hal: string;
    tanggal_surat: Date;
    tujuan_surat: string;
    isi_surat: string;
    tembusan: string[];
    ttd_id: string;
    surat_masuk_?: number;
    status: Status;
  }): Promise<SuratKeluar> {
    return this.db.suratKeluar.create({
      data: {
        ...data,
        tujuan_surat: data.tujuan_surat as any,
        tembusan: data.tembusan as any,
      },
    });
  }

  async getAllCountSuratMasukSuratKeluar(): Promise<{
    total_surat_masuk: number;
    total_surat_keluar: number;
  }> {
    const total_surat_masuk = await this.db.suratMahasiswa.count();
    const total_surat_keluar = await this.db.suratKeluar.count();
    return {
      total_surat_masuk,
      total_surat_keluar,
    };
  }

  async getAll(limit: number, offset: number) {
    const [surat, total] = await this.db.$transaction([
      this.db.suratKeluar.findMany({
        include: {
          tipe_surat: true,
          surat_masuk: {
            include: {
              mahasiswa: {
                include: {
                  user: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratKeluar.count(),
    ]);
    return {
      surat,
      total,
    };
  }

  async getById(idParam: any) {
    // ✅ Defensive programming - extract id jika berupa object
    let id: number;

    if (typeof idParam === "object" && idParam.params?.id) {
      // Jika masih berupa context object
      id = parseInt(idParam.params.id);
    } else if (typeof idParam === "string") {
      id = parseInt(idParam);
    } else {
      id = idParam;
    }

    console.log("Final ID for query:", id, typeof id);

    return this.db.suratKeluar.findUnique({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        Komentar: {
          where: { deletedAt: null },
          orderBy: { createdAt: "desc" },
        },
        Progress: {
          include: { role: true },
          where: { deletedAt: null },
          orderBy: { createdAt: "desc" },
        },
        Lampiran: {
          where: { deletedAt: null },
        },
        pemberi_ttd: true,
        surat_masuk: {
          include: {
            lampirans: true,
          },
        },
      },
    });
  }

  public async getByStatus(
    status: Status[] = ["DISETUJUI"],
    limit: number,
    offset: number,
  ) {
    const where: any = {
      status: {
        in: status,
      },
    };

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratKeluar.findMany({
        include: {
          Progress: {
            orderBy: {
              createdAt: "desc",
            },
          },
          surat_masuk: {
            include: {
              mahasiswa: {
                include: {
                  user: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
          tipe_surat: true,
        },
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratKeluar.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  public async getByRole(role: number, limit: number, offset: number) {
    const where: any = {
      Progress: {
        some: {
          role: {
            id: role,
          },
        },
      },
    };

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratKeluar.findMany({
        include: {
          Progress: {
            where: {
              role: {
                id: role,
              },
            },
            orderBy: {
              createdAt: "desc",
            },
          },
          surat_masuk: {},
        },
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratKeluar.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  async changeStatus(id: number, status: Status): Promise<SuratKeluar> {
    const updatedSurat = this.db.suratKeluar.update({
      where: { id },
      data: { status },
    });

    return updatedSurat;
  }

  public async extractDocxData(id: number, set: any) {
    try {
      const suratKeluar = await this.getById(id);
      if (!suratKeluar) {
        return createResponse(404, "Surat Keluar not found", null);
      }

      console.log("=== DEBUG LAMPIRAN (Service) ===");
      console.log("Surat Keluar ID:", id);
      console.log("Total Lampiran:", suratKeluar.Lampiran?.length);

      const lampiranArray = suratKeluar.Lampiran || [];

      // Find the latest DOCX file
      let docxFilePath: string | undefined = undefined;
      if (Array.isArray(lampiranArray)) {
        const sortedLampiran = lampiranArray.sort(
          (a, b) =>
            new Date(b.createdAt ?? 0).getTime() -
            new Date(a.createdAt ?? 0).getTime(),
        );
        const docxLampiran = sortedLampiran.find((lampiran) =>
          lampiran.link_lampiran.toLowerCase().endsWith(".docx"),
        );
        docxFilePath = docxLampiran?.link_lampiran;
      }

      if (!docxFilePath) {
        return createResponse(
          400,
          "DOCX file not found for this Surat Keluar",
          {
            debug: {
              totalLampiran: lampiranArray?.length || 0,
              lampiranDetails:
                lampiranArray?.map((l) => ({
                  file: l.link_lampiran,
                  extension: l.link_lampiran.split(".").pop(),
                })) || [],
            },
          },
        );
      }

      console.log("Found DOCX file:", docxFilePath);

      // ✅ PERBAIKI: Download file dari Google Cloud Storage
      let fileBuffer: Buffer;

      if (docxFilePath.startsWith("http")) {
        // File di Google Cloud Storage - download via HTTP
        console.log("Downloading from GCS:", docxFilePath);
        const response = await fetch(docxFilePath);
        if (!response.ok) {
          throw new Error(`Failed to download file: ${response.statusText}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        fileBuffer = Buffer.from(arrayBuffer);
        console.log("Download successful, buffer size:", fileBuffer.length);
      } else {
        // File lokal
        const fs = require("fs");
        fileBuffer = fs.readFileSync(docxFilePath);
      }

      // ✅ Extract text menggunakan mammoth
      const mammoth = require("mammoth");

      const extractedData = await mammoth.extractRawText({
        buffer: fileBuffer,
      });

      console.log(
        "Text extraction successful, length:",
        extractedData.value.length,
      );

      const rawText = extractedData.value;

      const parsedFields = this.parseDocxContent(rawText);

      const parsedData = {
        nomor_surat: suratKeluar.nomor_surat || "-",
        lampiran: suratKeluar.lampiran || "-",
        tanggal_surat: suratKeluar.tanggal_surat,
        hal: parsedFields.hal || suratKeluar.hal,
        tujuan_surat: parsedFields.tujuan_surat || suratKeluar.tujuan_surat,
        isi_surat: parsedFields.isi_surat || suratKeluar.isi_surat,
        tembusan: parsedFields.tembusan || suratKeluar.tembusan,
        // isi_surat: this.convertRawTextToHTML(rawText),
        docx_file_used: docxFilePath, // Debug info
        raw_extracted_text: rawText,
      };

      return createResponse(
        200,
        "DOCX data extracted successfully",
        parsedData,
      );
    } catch (err: any) {
      console.error("Error in extractDocxData service:", err);
      return createResponse(500, "Error extracting DOCX data", {
        error: err.message,
        stack: err.stack,
      });
    }
  }

  // private convertRawTextToHTML(rawText: string): string {
  //   // Simple conversion - split by double newlines untuk paragraphs
  //   const paragraphs = rawText
  //     .split("\n\n")
  //     .filter((p) => p.trim().length > 0)
  //     .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
  //     .join("");

  //   return paragraphs;
  // }

  private parseDocxContent(rawText: string) {
    try {
      // Parse berdasarkan pattern yang ada di raw text
      const lines = rawText
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      let hal = "";
      let tujuan_surat = "";
      let isi_surat = "";
      let tembusan: string[] = [];

      // Parse Hal
      const halMatch = rawText.match(/Hal\.\s*:\s*(.+?)(?:\n|Yth\.)/);
      if (halMatch) {
        hal = halMatch[1].trim();
      }

      // Parse Tujuan Surat (setelah "Yth." sampai sebelum "Sehubungan")
      const tujuanMatch = rawText.match(/Yth\.(.+?)(?=Sehubungan)/s);
      if (tujuanMatch) {
        const tujuanLines = tujuanMatch[1]
          .trim()
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line.length > 0);
        tujuan_surat = `<p>Yth. ${tujuanLines.join("<br>")}</p>`;
      }

      // Parse Isi Surat (dari "Sehubungan" sampai sebelum "a.n. Dekan")
      const isiMatch = rawText.match(/Sehubungan(.+?)(?=a\.n\. Dekan)/s);
      if (isiMatch) {
        const isiContent = isiMatch[0].trim();

        // Convert ke HTML format
        const paragraphs = isiContent
          .split("\n\n")
          .map((p) => p.trim())
          .filter((p) => p.length > 0)
          .map((p) => {
            // Replace tabs dan line breaks
            const cleanP = p.replace(/\t/g, " ").replace(/\n/g, "<br>");
            return `<p>${cleanP}</p>`;
          });

        isi_surat = paragraphs.join("");
      }

      // Parse Tembusan
      const tembusanMatch = rawText.match(/Tembusan:\s*(.+?)$/s);
      if (tembusanMatch) {
        tembusan = tembusanMatch[1]
          .trim()
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line.length > 0);
      }

      return {
        hal,
        tujuan_surat,
        isi_surat,
        tembusan,
      };
    } catch (error) {
      console.error("Error parsing DOCX content:", error);
      return {};
    }
  }

  public async getAntrianTiapSurat(status: Status[] = ["DISETUJUI"]) {
    const where: any = {
      status: {
        in: status,
      },
    };

    const groupByLetter = await this.db.suratKeluar.findMany({
      where: where,
      include: {
        Progress: {
          where: where,
          orderBy: {
            createdAt: "desc",
          },
        },
        tipe_surat: true, // Menyertakan referensi nama surat
      },
    });

    // Lakukan pengelompokan berdasarkan tipe_surat
    const groupedData = groupByLetter.reduce(
      (acc, item) => {
        const key = item.tipe_surat?.id;
        if (!key) {
          return acc; // Skip if key is undefined
        }
        if (!acc[key]) {
          acc[key] = {
            tipe_surat: key,
            nama_surat: item.tipe_surat?.nama_surat || "Unknown", // Use optional chaining
            jumlah: 0,
          };
        }
        acc[key].jumlah += 1;
        return acc;
      },
      {} as Record<
        string,
        { tipe_surat: string; nama_surat: string; jumlah: number }
      >,
    );

    return Object.values(groupedData);
  }

  public async getByExcludedStatus(
    status: Status[] = ["DISETUJUI"],
    role: number,
    limit: number,
    offset: number,
  ) {
    const where: any = {
      status: {
        notIn: status,
      },
      Progress: {
        some: {
          role: {
            id: role,
          },
        },
      },
    };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratKeluar.findMany({
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          Progress: {
            orderBy: {
              createdAt: "desc",
            },
          },
          surat_masuk: {
            include: {
              mahasiswa: {
                include: {
                  user: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratKeluar.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  async updateSuratKeluar(
    id: number,
    data: {
      nomor_surat?: string;
      lampiran?: string;
      hal?: string;
      tanggal_surat?: Date;
      tujuan_surat?: string;
      isi_surat?: string;
      tembusan?: string[];
      ttd_id?: string;
      surat_masuk_?: number;
      status?: Status;
    },
  ): Promise<SuratKeluar> {
    // Convert array fields to proper format for database
    const formattedData = {
      ...data,
      tujuan_surat: data.tujuan_surat as any,
      tembusan: data.tembusan as any,
    };

    return this.db.suratKeluar.update({
      where: {
        id,
        deletedAt: null, // Only update if not deleted
      },
      data: formattedData,
    });
  }

  async changeNomorSurat(
    id: number,
    nomor_surat: string,
  ): Promise<SuratKeluar> {
    return this.db.suratKeluar.update({
      where: { id },
      data: { nomor_surat },
    });
  }

  async deleteById(id: number): Promise<SuratKeluar> {
    return this.db.suratKeluar.delete({
      where: { id },
    });
  }
}
