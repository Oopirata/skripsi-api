import { createResponse, handleError } from "../../../utils/responseHelper";
import { PembimbingMappingService } from "../services/pembimbing-mapping-service";
import db from "../../../infrastructure/database/db";
import { Status } from "@prisma/client";
import * as XLSX from "xlsx";
import ExcelJS from "exceljs";

export class MappingController {
  constructor(private readonly mappingService: PembimbingMappingService) {}

  public getByMahasiswaUuid = async (
    uuid_mahasiswa: string,
    set: any
  ) => {
    try {
      const result = await this.mappingService.getByMahasiswaUuid(
        uuid_mahasiswa
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  };

  // Dashboard untuk Dosen Koordinator: tampilkan seluruh dosen pembimbing dalam prodi yang sama
  // beserta daftar mahasiswa bimbingannya (dari tabel PembimbingMapping, baik sebagai pembimbing1 atau pembimbing2)
  public getDashboardByKoordinator = async (userUuid: string, set: any) => {
    try {
      // Ambil prodi dari user (koordinator) saat ini
      const koordinator = await db.pegawai.findUnique({
        where: { uuid: userUuid },
        select: { id_prodi: true },
      });

      if (!koordinator || !koordinator.id_prodi) {
        return createResponse(404, "Data prodi koordinator tidak ditemukan", []);
      }

      const id_prodi = koordinator.id_prodi;

      // Ambil seluruh dosen pembimbing (roleId 21) dalam prodi yang sama
      const dosenPembimbing = await db.user.findMany({
        select: {
          uuid: true,
          name: true,
          Pegawai: { select: { nip: true } },
        },
        where: {
          deletedAt: null,
          Pegawai: {
            id_prodi: id_prodi,
            deletedAt: null,
          },
          HakAkses: {
            some: {
              role: 21, // Dosen Pembimbing
              deletedAt: null,
            },
          },
        },
      });

      const pembimbingUuids = new Set((dosenPembimbing || []).map((d) => d.uuid));

      // Ambil seluruh mapping mahasiswa dalam prodi tsb
      const mappings = await db.pembimbingMapping.findMany({
        where: {
          mahasiswa: {
            id_prodi: id_prodi,
            deletedAt: null,
          },
          deletedAt: null,
        },
        include: {
          mahasiswa: {
            include: {
              user: { select: { uuid: true, name: true } },
              prodi: { select: { id_prodi: true, nama_prodi: true } },
            },
          },
        },
      });

      // Bentuk map pembimbingUuid -> daftar mahasiswa
      const mapPembimbing: Record<string, Array<{
        uuid: string;
        nim: string | null;
        nama: string;
        prodi?: string | null;
        peran: "Pembimbing 1" | "Pembimbing 2";
      }>> = {};

      for (const m of mappings) {
        const mhsUuid = m.mahasiswa?.uuid || m.uuid_mahasiswa;
        const nim = m.mahasiswa?.nim || null;
        const nama = m.mahasiswa?.user?.name || "-";
        const prodiNama = m.mahasiswa?.prodi?.nama_prodi || null;

        if (m.pembimbing1_uuid && pembimbingUuids.has(m.pembimbing1_uuid)) {
          if (!mapPembimbing[m.pembimbing1_uuid]) mapPembimbing[m.pembimbing1_uuid] = [];
          mapPembimbing[m.pembimbing1_uuid].push({
            uuid: mhsUuid,
            nim,
            nama,
            prodi: prodiNama,
            peran: "Pembimbing 1",
          });
        }
        if (m.pembimbing2_uuid && pembimbingUuids.has(m.pembimbing2_uuid)) {
          if (!mapPembimbing[m.pembimbing2_uuid]) mapPembimbing[m.pembimbing2_uuid] = [];
          mapPembimbing[m.pembimbing2_uuid].push({
            uuid: mhsUuid,
            nim,
            nama,
            prodi: prodiNama,
            peran: "Pembimbing 2",
          });
        }
      }

      // Susun hasil akhir per dosen
      const result = (dosenPembimbing || []).map((d) => {
        const mahasiswa = mapPembimbing[d.uuid] || [];
        return {
          uuid: d.uuid,
          name: d.name,
          nip: d.Pegawai?.nip || "-",
          jumlah: mahasiswa.length,
          mahasiswa,
        };
      });

      // Urutkan berdasarkan nama dosen
      result.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  };

  public upsert = async (
    body: {
      uuid_mahasiswa: string;
      pembimbing1_uuid: string;
      pembimbing2_uuid?: string | null;
    },
    set: any
  ) => {
    try {
      if (!body.uuid_mahasiswa || !body.pembimbing1_uuid) {
        return createResponse(400, "uuid_mahasiswa dan pembimbing1_uuid wajib diisi");
      }
      const result = await this.mappingService.upsertMapping(body);

      // Redirect surat SPPTA yang menunggu koordinator ke Pembimbing 1
      const pending = await db.suratMahasiswa.findMany({
        where: {
          uuid_mahasiswa: body.uuid_mahasiswa,
          tipe_suratId: "sppta",
          status: Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
        },
      });
      for (const surat of pending) {
        await db.suratMahasiswa.update({
          where: { id: surat.id },
          data: { status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING },
        });
        await db.progress.create({
          data: {
            id_surat: surat.id,
            roleId: 21,
            status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            uuidTujuan: body.pembimbing1_uuid,
            tanggal: new Date(),
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        });
      }
      return createResponse(200, "Mapping tersimpan", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  };

  public update = async (
    uuid_mahasiswa: string,
    body: {
      pembimbing1_uuid: string;
      pembimbing2_uuid?: string | null;
    },
    set: any,
    userUuid?: string
  ) => {
    try {
      if (!body.pembimbing1_uuid) {
        return createResponse(400, "pembimbing1_uuid wajib diisi");
      }

      // Check if mapping exists
      const existing = await this.mappingService.getByMahasiswaUuid(uuid_mahasiswa);
      if (!existing || existing.deletedAt) {
        return createResponse(404, "Mapping tidak ditemukan atau sudah dihapus");
      }

      // Validate pembimbing1 and pembimbing2 are different
      if (body.pembimbing2_uuid && body.pembimbing1_uuid === body.pembimbing2_uuid) {
        return createResponse(400, "Pembimbing 1 dan Pembimbing 2 tidak boleh sama");
      }

      // Get koordinator's prodi for validation
      let id_prodi: number | null = null;
      if (userUuid) {
        const koordinator = await db.pegawai.findUnique({
          where: { uuid: userUuid },
          select: { id_prodi: true },
        });
        if (koordinator?.id_prodi) {
          id_prodi = koordinator.id_prodi;
        }
      }

      // Validate pembimbing1 exists, has role 21, and in same prodi (if prodi check needed)
      const pemb1 = await db.user.findFirst({
        where: {
          uuid: body.pembimbing1_uuid,
          deletedAt: null,
          HakAkses: { some: { role: 21, deletedAt: null } },
          ...(id_prodi ? { Pegawai: { id_prodi, deletedAt: null } } : {}),
        },
        include: {
          Pegawai: { select: { nip: true, id_prodi: true } },
        },
      });

      if (!pemb1) {
        // More specific error checking
        const anyPemb1 = await db.user.findFirst({
          where: { uuid: body.pembimbing1_uuid, deletedAt: null },
          include: {
            HakAkses: { select: { role: true } },
            Pegawai: { select: { id_prodi: true } },
          },
        });

        if (!anyPemb1) {
          return createResponse(400, "Pembimbing 1 tidak ditemukan di database");
        }

        const roles = anyPemb1.HakAkses?.map((h) => h.role) || [];
        if (!roles.includes(21)) {
          return createResponse(
            400,
            `Pembimbing 1 bukan Dosen Pembimbing (role 21). Role saat ini: ${roles.join(", ")}`
          );
        }

        if (id_prodi && anyPemb1.Pegawai?.id_prodi !== id_prodi) {
          return createResponse(400, "Pembimbing 1 berada di prodi lain");
        }

        return createResponse(400, "Pembimbing 1 tidak valid (mungkin sudah dihapus)");
      }

      // Validate pembimbing2 if provided
      if (body.pembimbing2_uuid) {
        const pemb2 = await db.user.findFirst({
          where: {
            uuid: body.pembimbing2_uuid,
            deletedAt: null,
            HakAkses: { some: { role: 21, deletedAt: null } },
            ...(id_prodi ? { Pegawai: { id_prodi, deletedAt: null } } : {}),
          },
          include: {
            Pegawai: { select: { nip: true, id_prodi: true } },
          },
        });

        if (!pemb2) {
          // More specific error checking
          const anyPemb2 = await db.user.findFirst({
            where: { uuid: body.pembimbing2_uuid, deletedAt: null },
            include: {
              HakAkses: { select: { role: true } },
              Pegawai: { select: { id_prodi: true } },
            },
          });

          if (!anyPemb2) {
            return createResponse(400, "Pembimbing 2 tidak ditemukan di database");
          }

          const roles = anyPemb2.HakAkses?.map((h) => h.role) || [];
          if (!roles.includes(21)) {
            return createResponse(
              400,
              `Pembimbing 2 bukan Dosen Pembimbing (role 21). Role saat ini: ${roles.join(", ")}`
            );
          }

          if (id_prodi && anyPemb2.Pegawai?.id_prodi !== id_prodi) {
            return createResponse(400, "Pembimbing 2 berada di prodi lain");
          }

          return createResponse(400, "Pembimbing 2 tidak valid (mungkin sudah dihapus)");
        }
      }

      const result = await this.mappingService.updateMapping(uuid_mahasiswa, body);
      return createResponse(200, "Mapping berhasil diperbarui", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  };

  public delete = async (uuid_mahasiswa: string, set: any) => {
    try {
      // Check if mapping exists
      const existing = await this.mappingService.getByMahasiswaUuid(uuid_mahasiswa);
      if (!existing) {
        return createResponse(404, "Mapping tidak ditemukan");
      }

      const result = await this.mappingService.deleteMapping(uuid_mahasiswa);
      return createResponse(200, "Mapping berhasil dihapus", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  };


  // Download Excel template for bulk import mapping
  public downloadTemplate = async (set: any) => {
    try {
      const wb = new ExcelJS.Workbook();
      const ws = wb.addWorksheet("Template");

      // Title
      ws.mergeCells("A1:C1");
      const titleCell = ws.getCell("A1");
      titleCell.value = "Template Mapping Pembimbing Tugas Akhir";
      titleCell.font = { bold: true, size: 14 };
      titleCell.alignment = { horizontal: "center" } as any;

      // Sub-title (timestamp)
      ws.mergeCells("A2:C2");
      const subCell = ws.getCell("A2");
      const ts = new Date().toLocaleString("id-ID");
      subCell.value = `Diunduh: ${ts}`;
      subCell.alignment = { horizontal: "center" } as any;

      // Instruction row
      ws.mergeCells("A3:C3");
      const infoCell = ws.getCell("A3");
      infoCell.value = "Petunjuk: Baris berwarna kuning adalah CONTOH. Hapus baris contoh sebelum melakukan import.";
      infoCell.font = { italic: true, color: { argb: "FF8A6D3B" } } as any; // brown/orange hint
      infoCell.alignment = { horizontal: "center" } as any;

      // Header row (explicit values so header terlihat di Excel)
      const headerRowIdx = 4;
      const headerLabels = [
        "NIM",
        "NIP Pembimbing 1",
        "NIP Pembimbing 2 (Opsional)",
      ];
      // Tulis mulai kolom A (tanpa offset) agar header persis di atas tabel
      ws.getRow(headerRowIdx).values = headerLabels;
      const headerRow = ws.getRow(headerRowIdx);
      headerRow.font = { bold: true };
      headerRow.alignment = { horizontal: "center", vertical: "middle", wrapText: true } as any;
      headerRow.height = 20;
      headerRow.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        } as any;
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFEFEFEF" },
        } as any;
      });

      // Sample row
      const sampleRow = ws.addRow(["24010320120001", "198012312022011001", "198407012022031002"]);
      sampleRow.alignment = { vertical: "middle" } as any;
      sampleRow.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        } as any;
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFFFF2CC" }, // light yellow to mark example
        } as any;
      });
      // Add note to A5 (first cell of example row)
      const exampleRowIdx = headerRowIdx + 1;
      const exampleCell = ws.getCell(`A${exampleRowIdx}`);
      (exampleCell as any).note = "Contoh — hapus baris ini sebelum import.";

      // Set number format as text to preserve leading zeros
      ws.getColumn(1).numFmt = "@"; // NIM
      ws.getColumn(2).numFmt = "@"; // NIP1
      ws.getColumn(3).numFmt = "@"; // NIP2

      // Autosize columns based on header + sample
      const desiredWidths = [
        Math.max("NIM".length, 16) + 2,
        Math.max("NIP Pembimbing 1".length, 18) + 2,
        Math.max("NIP Pembimbing 2 (Opsional)".length, 24) + 2,
      ];
      desiredWidths.forEach((w, i) => (ws.getColumn(i + 1).width = Math.min(w, 50)));

      // Freeze and filter
      ws.views = [{ state: "frozen", ySplit: headerRowIdx } as any];
      ws.autoFilter = { from: `A${headerRowIdx}`, to: `C${headerRowIdx}` } as any;

      const buf = (await wb.xlsx.writeBuffer()) as ArrayBuffer;
      const nodeBuf = Buffer.from(buf);

      set.headers = {
        ...set.headers,
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="mapping-template.xlsx"`,
      };
      set.status = 200;
      // Add instruction sheet after generating Template sheet
      const wsInfo = wb.addWorksheet("Petunjuk");
      wsInfo.mergeCells("A1:D1");
      const infoTitle = wsInfo.getCell("A1");
      infoTitle.value = "Petunjuk Pengisian Template Mapping";
      infoTitle.font = { bold: true, size: 13 };
      infoTitle.alignment = { horizontal: "center" } as any;

      const lines = [
        "1. Isi data pada Sheet 'Template' mulai dari baris setelah header.",
        "2. Header WAJIB persis: NIM | NIP Pembimbing 1 | NIP Pembimbing 2 (Opsional).",
        "3. Baris berwarna kuning adalah CONTOH. Hapus baris contoh sebelum import.",
        "4. Kolom wajib: NIM dan NIP Pembimbing 1. Kolom NIP Pembimbing 2 boleh dikosongkan.",
        "5. Pembimbing 1 dan Pembimbing 2 TIDAK BOLEH orang yang sama.",
        "6. Pastikan NIM mahasiswa dan NIP dosen berada dalam Prodi Anda.",
        "7. Jangan menambah/mengubah urutan kolom, merged cell, atau format header.",
        "8. BATASAN: Maksimal 500 baris data dan ukuran file maksimal 5MB.",
        "9. Simpan file sebagai .xlsx lalu lakukan Import di halaman Mapping Pembimbing.",
      ];
      let r = 3;
      for (const line of lines) {
        const cell = wsInfo.getCell(`A${r}`);
        cell.value = line;
        cell.alignment = { wrapText: true } as any;
        wsInfo.mergeCells(`A${r}:D${r}`);
        r++;
      }

      // Borders and nice width
      for (let i = 1; i < r; i++) {
        const row = wsInfo.getRow(i);
        row.eachCell((cell) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          } as any;
        });
      }
      wsInfo.columns = [
        { width: 90 },
        { width: 5 },
        { width: 5 },
        { width: 5 },
      ] as any;

      const finalBuf = (await wb.xlsx.writeBuffer()) as ArrayBuffer;
      const finalNodeBuf = Buffer.from(finalBuf);
      return new Response(finalNodeBuf);
    } catch (err: any) {
      return handleError(err, set);
    }
  };

  // Export current mapping for Koordinator's prodi to Excel
  public exportByProdi = async (userUuid: string, set: any) => {
    try {
      const koordinator = await db.pegawai.findUnique({
        where: { uuid: userUuid },
        include: { 
          prodi: { select: { id_prodi: true, kode_prodi: true, nama_prodi: true } }
        },
      });
      if (!koordinator || !koordinator.prodi?.id_prodi) {
        return createResponse(404, "Data prodi koordinator tidak ditemukan", []);
      }
      const id_prodi = koordinator.prodi.id_prodi;
      const koordinatorProdiName = koordinator.prodi.nama_prodi || `Prodi ${koordinator.prodi.kode_prodi || "?"}`;


      // Get all mappings and join dosen by NIP for readability
      const mappings = await db.pembimbingMapping.findMany({
        where: {
          mahasiswa: { id_prodi, deletedAt: null },
          deletedAt: null,
        },
        include: {
          mahasiswa: {
            include: {
              user: { select: { name: true } },
              prodi: { select: { nama_prodi: true } },
            },
          },
        },
      });

      // Fetch pegawai by uuids to get NIP/Name
      const pembimbingUuids = Array.from(
        new Set(
          mappings
            .flatMap((m) => [m.pembimbing1_uuid, m.pembimbing2_uuid])
            .filter(Boolean) as string[]
        )
      );
      const pegawai = await db.user.findMany({
        where: { uuid: { in: pembimbingUuids } },
        select: { uuid: true, name: true, Pegawai: { select: { nip: true } } },
      });
      const pegawaiMap = new Map(
        pegawai.map((p) => [p.uuid, { nip: p.Pegawai?.nip || "", name: p.name }])
      );

      const wb = new ExcelJS.Workbook();
      const ws = wb.addWorksheet("Mapping");

      // Derive prodi name from first mapping if available
      const prodiNamaHeader = mappings[0]?.mahasiswa?.prodi?.nama_prodi || "Prodi";

      // Title rows
      ws.mergeCells("A1:G1");
      const titleCell = ws.getCell("A1");
      titleCell.value = `Mapping Pembimbing - ${prodiNamaHeader}`;
      titleCell.font = { bold: true, size: 14 };
      titleCell.alignment = { horizontal: "center" } as any;

      ws.mergeCells("A2:G2");
      const subCell = ws.getCell("A2");
      subCell.value = `Diekspor: ${new Date().toLocaleString("id-ID")}`;
      subCell.alignment = { horizontal: "center" } as any;

      // Create styled table with headers so judul kolom terlihat jelas
      const headerRowIdx = 3;
      const columnNames = [
        "NIM",
        "Nama Mahasiswa",
        "Program Studi",
        "NIP Pembimbing 1",
        "Nama Pembimbing 1",
        "NIP Pembimbing 2",
        "Nama Pembimbing 2",
      ];
      const dataRows: any[] = [];
      for (const m of mappings) {
        const mhsNim = m.mahasiswa?.nim || "";
        const mhsNama = m.mahasiswa?.user?.name || "";
        const prodiNama = m.mahasiswa?.prodi?.nama_prodi || "";
        const p1 = m.pembimbing1_uuid ? pegawaiMap.get(m.pembimbing1_uuid) : undefined;
        const p2 = m.pembimbing2_uuid ? pegawaiMap.get(m.pembimbing2_uuid) : undefined;
        dataRows.push([
          mhsNim,
          mhsNama,
          prodiNama,
          p1?.nip || "",
          p1?.name || "",
          p2?.nip || "",
          p2?.name || "",
        ]);
      }

      // Write header row explicitly for clarity
  // Header harus mulai dari kolom A agar sejajar dengan data
  ws.getRow(headerRowIdx).values = columnNames;
      const hdr = ws.getRow(headerRowIdx);
      hdr.font = { bold: true };
      hdr.alignment = { horizontal: "center", vertical: "middle", wrapText: true } as any;
      hdr.height = 20;
      hdr.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        } as any;
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFEFEFEF" },
        } as any;
      });

      // Insert data rows starting row 4
      dataRows.forEach((r) => {
        const row = ws.addRow(r);
        row.eachCell((cell) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          } as any;
        });
      });

      // Format text columns to preserve leading zeros
      ws.getColumn(1).numFmt = "@"; // NIM
      ws.getColumn(4).numFmt = "@"; // NIP 1
      ws.getColumn(6).numFmt = "@"; // NIP 2

      // Autosize columns based on header and data
      for (let c = 1; c <= columnNames.length; c++) {
        let max = columnNames[c - 1].length + 2;
        ws.getColumn(c).eachCell({ includeEmpty: true }, (cell) => {
          const v = cell.value ? String(cell.value) : "";
          max = Math.max(max, v.length + 2);
        });
        ws.getColumn(c).width = Math.min(max, 50);
      }

      // Alignment: left for names/prodi, center for identifiers
      const centerCols = [1, 4, 6];
      centerCols.forEach((idx) => {
        ws.getColumn(idx).alignment = { horizontal: "center" } as any;
      });

      // Freeze and autofilter
      ws.views = [{ state: "frozen", ySplit: headerRowIdx } as any];
      ws.autoFilter = { from: "A3", to: "G3" } as any;

      const buffer = (await wb.xlsx.writeBuffer()) as ArrayBuffer;
      const nodeBuf = Buffer.from(buffer);

      const ts = new Date().toISOString().slice(0, 10);
      set.headers = {
        ...set.headers,
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="mapping-prodi-${ts}.xlsx"`,
      };
      set.status = 200;
      return new Response(nodeBuf);
    } catch (err: any) {
      return handleError(err, set);
    }
  };

  // Import Excel and upsert mappings for Koordinator's prodi
  public importFromExcel = async (
    userUuid: string,
    body: { file: File },
    set: any
  ) => {
    try {
      const koordinator = await db.pegawai.findUnique({
        where: { uuid: userUuid },
        include: { 
          prodi: { select: { id_prodi: true, kode_prodi: true, nama_prodi: true } }
        },
      });
      if (!koordinator || !koordinator.prodi?.id_prodi) {
        return createResponse(404, "Data prodi koordinator tidak ditemukan", []);
      }
      const id_prodi = koordinator.prodi.id_prodi;
      const koordinatorProdiName = koordinator.prodi.nama_prodi || `Prodi ${koordinator.prodi.kode_prodi || "?"}`;


      const file = body?.file as File;
      if (!file) {
        return createResponse(400, "File tidak ditemukan dalam request", null, set);
      }

      // Validasi ukuran file (max 5MB)
      const maxFileSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxFileSize) {
        return createResponse(400, `Ukuran file terlalu besar. Maksimal 5MB. Ukuran file Anda: ${(file.size / 1024 / 1024).toFixed(2)}MB`, null, set);
      }

      const ab = await file.arrayBuffer();
      const buf = Buffer.from(ab);
      const wb = XLSX.read(buf, { type: "buffer" });
      const ws = wb.Sheets[wb.SheetNames[0]]; // Sheet "Template"

      // Header ada di baris 4 (index 3). Gunakan baris itu sebagai header.
      const headerRowIndexZeroBased = 3;
      const json: any[] = XLSX.utils.sheet_to_json(ws, {
        defval: "",
        range: headerRowIndexZeroBased,
      });

      // Validasi jumlah rows (max 500 rows)
      const maxRows = 500;
      if (json.length > maxRows) {
        return createResponse(400, `Terlalu banyak baris data. Maksimal ${maxRows} baris. File Anda memiliki ${json.length} baris.`, null, set);
      }

      // Validasi header minimal (fleksibel huruf besar kecil)
      const headerKeys = new Set(
        Object.keys(json[0] || {}).map((k) => String(k).toLowerCase().trim())
      );
      const hasNim = headerKeys.has("nim");
      const hasNip1 =
        headerKeys.has("nip pembimbing 1") ||
        headerKeys.has("nip_pembimbing1") ||
        headerKeys.has("nip pembimbing1") ||
        headerKeys.has("nip pembimbing_1");
      if (!hasNim || !hasNip1) {
        return createResponse(
          400,
          "Header tidak sesuai template. Wajib ada kolom: NIM dan NIP Pembimbing 1.",
          null,
          set
        );
      }

      // Accept keys: nim, nip_pembimbing1, nip_pembimbing2 (opsional)
      let inserted = 0,
        updated = 0,
        failed = 0;
      const errors: Array<{ row: number; nim?: string; error: string }> = [];

      // Collect all valid operations first (validation phase)
      const operations: Array<{
        mahasiswaUuid: string;
        pembimbing1Uuid: string;
        pembimbing2Uuid: string | null;
        nim: string;
        rowNum: number;
      }> = [];

      for (let i = 0; i < json.length; i++) {
        const row = json[i];
        const rowNum = headerRowIndexZeroBased + 1 + (i + 1); // nomor baris excel sebenarnya

        // Map fleksibel untuk nama kolom
        const lowerKeyMap: Record<string, any> = {};
        for (const [k, v] of Object.entries(row)) lowerKeyMap[String(k).toLowerCase()] = v;

        const nim = String(lowerKeyMap["nim"] || "").trim();
        const nip1 = String(
          lowerKeyMap["nip pembimbing 1"] ||
            lowerKeyMap["nip_pembimbing1"] ||
            lowerKeyMap["nip pembimbing1"] ||
            lowerKeyMap["nip pembimbing_1"] ||
            ""
        ).trim();
        const nip2 = String(
          lowerKeyMap["nip pembimbing 2 (opsional)"] ||
            lowerKeyMap["nip pembimbing 2"] ||
            lowerKeyMap["nip_pembimbing2"] ||
            lowerKeyMap["nip pembimbing2"] ||
            ""
        ).trim();

        if (!nim || !nip1) {
          failed++;
          errors.push({ row: rowNum, nim, error: "Kolom nim dan nip_pembimbing1 wajib diisi" });
          continue;
        }

        // Abaikan baris contoh jika masih ada (diberi highlight kuning di template)
        // Tidak mengandalkan warna, tapi jika NIM sama persis dengan contoh umum, lewati dengan catatan
        if (nim === "24010320120001") {
          // Skip silently
          continue;
        }

        // Validasi format: hanya digit (agar tidak kebaca salah karena spasi/char lain)
        if (!/^\d+$/.test(nim)) {
          failed++;
          errors.push({ row: rowNum, nim, error: "Format NIM harus angka tanpa spasi" });
          continue;
        }
        if (!/^\d+$/.test(nip1)) {
          failed++;
          errors.push({ row: rowNum, nim, error: "Format NIP Pembimbing 1 harus angka" });
          continue;
        }
        if (nip2 && !/^\d+$/.test(nip2)) {
          failed++;
          errors.push({ row: rowNum, nim, error: "Format NIP Pembimbing 2 harus angka" });
          continue;
        }

        // Validasi: Pembimbing 1 dan Pembimbing 2 tidak boleh sama
        if (nip2 && nip1 === nip2) {
          failed++;
          errors.push({ 
            row: rowNum, 
            nim, 
            error: `Pembimbing 1 dan Pembimbing 2 tidak boleh sama (NIP: ${nip1}). Pilih dosen yang berbeda atau kosongkan Pembimbing 2.` 
          });
          continue;
        }

        // Resolve mahasiswa by NIM within same prodi
        const mhs = await db.mahasiswa.findFirst({
          where: { nim, id_prodi, deletedAt: null },
          select: { uuid: true, nim: true },
        });
        if (!mhs) {
          // Debug: cek apakah mahasiswa ada di prodi lain atau sudah dihapus
          const mhsAnyProdi = await db.mahasiswa.findFirst({
            where: { nim, deletedAt: null },
            include: { prodi: { select: { id_prodi: true, nama_prodi: true, kode_prodi: true } } },
          });
          if (mhsAnyProdi && mhsAnyProdi.id_prodi !== id_prodi) {
            const otherProdiName = mhsAnyProdi.prodi?.nama_prodi || `Prodi ${mhsAnyProdi.prodi?.kode_prodi || "?"}`;
            failed++;
            errors.push({
              row: rowNum,
              nim,
              error: `Mahasiswa ditemukan di prodi "${otherProdiName}" (bukan prodi Anda: "${koordinatorProdiName}"). Hanya bisa mapping dalam prodi Anda.`,
            });
            continue;
          } 
          
          // Cek apakah NIM pernah ada tapi sudah dihapus
          const mhsDeleted = await db.mahasiswa.findFirst({
            where: { nim },
            select: { deletedAt: true },
          });
          if (mhsDeleted) {
            failed++;
            errors.push({
              row: rowNum,
              nim,
              error: "Mahasiswa sudah dihapus dari sistem (deletedAt tidak null). Tidak dapat digunakan untuk mapping.",
            });
            continue;
          } 
          
          // Truly not found
          failed++;
          errors.push({
            row: rowNum,
            nim,
            error: `Mahasiswa dengan NIM ${nim} tidak ditemukan di database. Periksa kembali NIM atau daftarkan mahasiswa terlebih dahulu.`,
          });
          continue;
        }

        // Resolve pembimbing1 by NIP within same prodi and role 21
        const pemb1 = await db.user.findFirst({
          where: {
            Pegawai: { nip: nip1, id_prodi, deletedAt: null },
            HakAkses: { some: { role: 21, deletedAt: null } },
            deletedAt: null,
          },
          select: { uuid: true, name: true },
        });
        if (!pemb1) {
          // Debug: cek apakah dosen ada tapi bukan role 21 atau di prodi lain
          const dosenAny = await db.user.findFirst({
            where: {
              Pegawai: { nip: nip1, deletedAt: null },
              deletedAt: null,
            },
            include: {
              Pegawai: { select: { id_prodi: true } },
              HakAkses: { select: { role: true } },
            },
          });
          if (dosenAny) {
            const roles = dosenAny.HakAkses?.map((h) => h.role) || [];
            if (!roles.includes(21)) {
              failed++;
              errors.push({
                row: rowNum,
                nim,
                error: `Dosen dengan NIP ${nip1} ditemukan tapi bukan Dosen Pembimbing (role 21). Role saat ini: ${roles.join(", ")}.`,
              });
            } else if (dosenAny.Pegawai?.id_prodi !== id_prodi) {
              failed++;
              errors.push({
                row: rowNum,
                nim,
                error: `Dosen Pembimbing 1 (NIP ${nip1}) berada di prodi lain. Hanya bisa mapping dosen dalam prodi Anda.`,
              });
            } else {
              failed++;
              errors.push({
                row: rowNum,
                nim,
                error: `Dosen Pembimbing 1 (NIP ${nip1}) tidak dapat digunakan (mungkin sudah dihapus atau tidak aktif).`,
              });
            }
          } else {
            failed++;
            errors.push({
              row: rowNum,
              nim,
              error: `Dosen dengan NIP ${nip1} tidak ditemukan di database. Periksa kembali NIP.`,
            });
          }
          continue;
        }

        let pemb2Uuid: string | null = null;
        if (nip2) {
          const pemb2 = await db.user.findFirst({
            where: {
              Pegawai: { nip: nip2, id_prodi, deletedAt: null },
              HakAkses: { some: { role: 21, deletedAt: null } },
              deletedAt: null,
            },
            select: { uuid: true, name: true },
          });
          if (!pemb2) {
            // Debug: cek apakah dosen ada tapi bukan role 21 atau di prodi lain
            const dosenAny = await db.user.findFirst({
              where: {
                Pegawai: { nip: nip2, deletedAt: null },
                deletedAt: null,
              },
              include: {
                Pegawai: { select: { id_prodi: true } },
                HakAkses: { select: { role: true } },
              },
            });
            if (dosenAny) {
              const roles = dosenAny.HakAkses?.map((h) => h.role) || [];
              if (!roles.includes(21)) {
                failed++;
                errors.push({
                  row: rowNum,
                  nim,
                  error: `Dosen dengan NIP ${nip2} ditemukan tapi bukan Dosen Pembimbing (role 21). Role saat ini: ${roles.join(", ")}.`,
                });
              } else if (dosenAny.Pegawai?.id_prodi !== id_prodi) {
                failed++;
                errors.push({
                  row: rowNum,
                  nim,
                  error: `Dosen Pembimbing 2 (NIP ${nip2}) berada di prodi lain. Hanya bisa mapping dosen dalam prodi Anda.`,
                });
              } else {
                failed++;
                errors.push({
                  row: rowNum,
                  nim,
                  error: `Dosen Pembimbing 2 (NIP ${nip2}) tidak dapat digunakan (mungkin sudah dihapus atau tidak aktif).`,
                });
              }
            } else {
              failed++;
              errors.push({
                row: rowNum,
                nim,
                error: `Dosen dengan NIP ${nip2} tidak ditemukan di database. Periksa kembali NIP.`,
              });
            }
            continue;
          }
          pemb2Uuid = pemb2.uuid;
        }

        // Validasi: Pembimbing 1 dan Pembimbing 2 tidak boleh sama (by UUID)
        if (pemb2Uuid && pemb1.uuid === pemb2Uuid) {
          failed++;
          errors.push({ 
            row: rowNum, 
            nim, 
            error: `Pembimbing 1 dan Pembimbing 2 tidak boleh orang yang sama. Pilih dosen yang berbeda atau kosongkan Pembimbing 2.` 
          });
          continue;
        }

        // Collect valid operation
        operations.push({
          mahasiswaUuid: mhs.uuid,
          pembimbing1Uuid: pemb1.uuid,
          pembimbing2Uuid: pemb2Uuid,
          nim,
          rowNum,
        });
      }

      // Execute all operations in a transaction for safety
      if (operations.length > 0) {
        try {
          await db.$transaction(async (tx) => {
            for (const op of operations) {
              // Check if mapping exists
              const existing = await tx.pembimbingMapping.findFirst({
                where: { uuid_mahasiswa: op.mahasiswaUuid, deletedAt: null },
              });

              if (existing) {
                // Update existing mapping
                await tx.pembimbingMapping.update({
                  where: { id: existing.id },
                  data: {
                    pembimbing1_uuid: op.pembimbing1Uuid,
                    pembimbing2_uuid: op.pembimbing2Uuid,
                    updatedAt: new Date(),
                  },
                });
                updated++;
              } else {
                // Insert new mapping
                await tx.pembimbingMapping.create({
                  data: {
                    uuid_mahasiswa: op.mahasiswaUuid,
                    pembimbing1_uuid: op.pembimbing1Uuid,
                    pembimbing2_uuid: op.pembimbing2Uuid,
                    createdAt: new Date(),
                  },
                });
                inserted++;
              }
            }
          });
        } catch (txErr: any) {
          console.error("Transaction failed:", txErr);
          return createResponse(500, "Gagal menyimpan data ke database. Tidak ada perubahan yang disimpan.", {
            inserted: 0,
            updated: 0,
            failed: operations.length + failed,
            errors: [...errors, { row: 0, error: `Transaction error: ${txErr.message}` }],
          }, set);
        }
      }

      return createResponse(200, "Import selesai", {
        inserted,
        updated,
        failed,
        errors,
      }, set);
    } catch (err: any) {
      return handleError(err, set);
    }
  };
}


