import { Elysia, t } from "elysia";
import { writeFile, readFile, unlink, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import crypto from "crypto";
import libre from "libreoffice-convert";
// import { promisify } from "util";
import { PDFDocument } from "pdf-lib";
import QRCode from "qrcode";
import fs from "fs";

// Promisify libreoffice-convert
// const convertAsync = promisify(libre.convert);

// Types
interface SignatureData {
  signerName: string;
  signerTitle: string;
  signDate: string;
  reason: string;
  location: string;
  documentId: string;
  verificationUrl?: string;
}

interface QRCodeOptions {
  position:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "center";
  size: number;
  margin: number;
}

interface AttachmentRecord {
  id: string;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  path: string;
  surat_keluar_id: string;
  created_at: Date;
}

export class DocumentService {
  private uploadDir = "./uploads";
  private processedDir = "./uploads/processed";

  constructor() {
    this.ensureDirectories();
  }

  private async ensureDirectories() {
    if (!existsSync(this.uploadDir)) {
      await mkdir(this.uploadDir, { recursive: true });
    }
    if (!existsSync(this.processedDir)) {
      await mkdir(this.processedDir, { recursive: true });
    }
  }

  // Generate unique filename
  public generateFileName(originalName: string, extension?: string): string {
    const timestamp = Date.now();
    const random = crypto.randomBytes(6).toString("hex");
    const ext = extension || path.extname(originalName);
    const name = path.basename(originalName, path.extname(originalName));
    return `${name}_${timestamp}_${random}${ext}`;
  }

  // Convert DOCX to PDF using LibreOffice
  async convertDocxToPdf(docxBuffer: Buffer): Promise<Buffer> {
    try {
      // Gunakan callback sebagai argumen ke-4 sesuai definisi tipe
      return await new Promise<Buffer>((resolve, reject) => {
        libre.convert(
          docxBuffer,
          ".pdf",
          undefined,
          (err: any, done: Buffer) => {
            if (err) {
              reject(err);
            } else {
              resolve(done);
            }
          }
        );
      });
    } catch (error) {
      console.error("Error converting DOCX to PDF:", error);
      throw new Error("Failed to convert DOCX to PDF");
    }
  }

  private async generateQRCode(
    data: string,
    size: number = 100
  ): Promise<Buffer> {
    try {
      // Generate QR code sebagai PNG buffer
      const qrCodeBuffer = await QRCode.toBuffer(data, {
        type: "png",
        width: size,
        margin: 1,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      return qrCodeBuffer;
    } catch (error) {
      console.error("Error generating QR code:", error);
      throw new Error("Failed to generate QR code");
    }
  }

  private calculateQRPosition(
    pageWidth: number,
    pageHeight: number,
    qrSize: number,
    position: QRCodeOptions["position"],
    margin: number = 20
  ): { x: number; y: number } {
    let x: number, y: number;

    switch (position) {
      case "top-right":
        x = pageWidth - qrSize - margin;
        y = pageHeight - qrSize - margin;
        break;
      case "top-left":
        x = margin;
        y = pageHeight - qrSize - margin;
        break;
      case "bottom-right":
        x = pageWidth - qrSize - margin;
        y = margin;
        break;
      case "bottom-left":
        x = margin;
        y = margin;
        break;
      case "center":
        x = (pageWidth - qrSize) / 2;
        y = (pageHeight - qrSize) / 2;
        break;
      default:
        // Default ke bottom-right
        x = pageWidth - qrSize - margin;
        y = margin;
    }

    return { x, y };
  }

  async getPDFFileByLink(pdfFilePath: string): Promise<Buffer> {
    try {
      let pdfBuffer: Buffer;
      if (
        pdfFilePath.startsWith("http://") ||
        pdfFilePath.startsWith("https://")
      ) {
        const response = await fetch(pdfFilePath);
        if (!response.ok) {
          throw new Error(
            `Failed to fetch file: ${response.status} ${response.statusText}`
          );
        }

        const arrayBuffer = await response.arrayBuffer();
        pdfBuffer = Buffer.from(arrayBuffer);
      } else {
        // It's a local file path - read from disk
        console.log("Reading PDF file from disk:", pdfFilePath);
        pdfBuffer = await readFile(pdfFilePath);
      }

      return pdfBuffer;
    } catch (error) {
      console.error("Error getting PDF file by link:", error);
      throw new Error("Failed to get PDF file by link");
    }
  }

  async convertDocxToPDFFileByLink(docxFilePath: string): Promise<Buffer> {
    try {
      let docxBuffer: Buffer;

      // Check if it's a URL or local file path
      if (
        docxFilePath.startsWith("http://") ||
        docxFilePath.startsWith("https://")
      ) {
        const response = await fetch(docxFilePath);
        if (!response.ok) {
          throw new Error(
            `Failed to fetch file: ${response.status} ${response.statusText}`
          );
        }

        const arrayBuffer = await response.arrayBuffer();
        docxBuffer = Buffer.from(arrayBuffer);
      } else {
        // It's a local file path - read from disk
        console.log("Reading DOCX file from disk:", docxFilePath);
        docxBuffer = await readFile(docxFilePath);
      }

      // Convert to PDF
      console.log("Converting DOCX to PDF...");
      console.log("DOCX file size:", docxBuffer.length, "bytes");

      return await this.convertDocxToPdf(docxBuffer);
    } catch (error: any) {
      console.error("Error converting DOCX file to PDF:", error);
      throw new Error(`Failed to convert DOCX file to PDF: ${error.message}`);
    }
  }

  async addQRCodeSignature(
    pdfBuffer: Buffer,
    signatureData: SignatureData,
    qrOptions: QRCodeOptions = {
      position: "bottom-right",
      size: 80,
      margin: 20,
    }
  ): Promise<Buffer> {
    try {
      const pdfDoc = await PDFLib.PDFDocument.load(pdfBuffer);

      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const { width, height } = firstPage.getSize();

      // 1. BUAT URL TRACKING UNTUK QR CODE (DISEDERHANAKAN)
      const trackingUrl = `https://apps-fsm.undip.ac.id/persuratan-mahasiswa/tracking/${signatureData.documentId}`;

      // 2. GENERATE QR CODE DENGAN URL SEDERHANA
      const qrCodeBuffer = await this.generateQRCode(
        trackingUrl,
        qrOptions.size * 3
      ); // 3x untuk kualitas

      // 3. EMBED QR CODE KE PDF
      const qrCodeImage = await pdfDoc.embedPng(qrCodeBuffer);

      // 4. CALCULATE POSITION
      const position = this.calculateQRPosition(
        width,
        height,
        qrOptions.size,
        qrOptions.position,
        qrOptions.margin
      );

      // 5. DRAW QR CODE
      firstPage.drawImage(qrCodeImage, {
        x: position.x,
        y: position.y,
        width: qrOptions.size,
        height: qrOptions.size,
      });

      // Save PDF
      const signedPdfBytes = await pdfDoc.save();
      return Buffer.from(signedPdfBytes);
    } catch (error) {
      console.error("Error adding QR code signature:", error);
      throw new Error("Failed to add QR code signature");
    }
  }

  //   // Add digital signature to PDF
  //   async addDigitalSignature(
  //     pdfBuffer: Buffer,
  //     signatureData: SignatureData
  //   ): Promise<Buffer> {
  //     try {
  //       const pdfDoc = await PDFLib.PDFDocument.load(pdfBuffer);

  //       // Get first page
  //       const pages = pdfDoc.getPages();
  //       const firstPage = pages[0];
  //       const { width, height } = firstPage.getSize();

  //       // Create signature text
  //       const signatureText = `
  // Ditandatangani secara digital oleh:
  // ${signatureData.signerName}
  // ${signatureData.signerTitle}
  // Tanggal: ${new Date(signatureData.signDate).toLocaleDateString("id-ID")}
  // Alasan: ${signatureData.reason}
  // Lokasi: ${signatureData.location}
  //       `.trim();

  //       // Add signature text to PDF
  //       firstPage.drawText(signatureText, {
  //         x: width - 300,
  //         y: 100,
  //         size: 8,
  //         color: PDFLib.rgb(0, 0, 0),
  //         opacity: 0.8,
  //       });

  //       // Add signature box
  //       firstPage.drawRectangle({
  //         x: width - 310,
  //         y: 50,
  //         width: 280,
  //         height: 80,
  //         borderColor: PDFLib.rgb(0, 0, 0),
  //         borderWidth: 1,
  //         opacity: 0.1,
  //       });

  //       // Save PDF
  //       const signedPdfBytes = await pdfDoc.save();
  //       return Buffer.from(signedPdfBytes);
  //     } catch (error) {
  //       console.error("Error adding digital signature:", error);
  //       throw new Error("Failed to add digital signature");
  //     }
  //   }

  async addNomorToPDFFileByLink(
    pdfFilePath: string,
    nomor: string
  ): Promise<Buffer> {
    try {
      let pdfBuffer: Buffer;

      // Check if it's a URL or local file path
      if (
        pdfFilePath.startsWith("http://") ||
        pdfFilePath.startsWith("https://")
      ) {
        const response = await fetch(pdfFilePath);
        if (!response.ok) {
          throw new Error(
            `Failed to fetch file: ${response.status} ${response.statusText}`
          );
        }
        const arrayBuffer = await response.arrayBuffer();
        pdfBuffer = Buffer.from(arrayBuffer);
      } else {
        // It's a local file path - read from disk
        console.log("Reading PDF file from disk:", pdfFilePath);
        pdfBuffer = await readFile(pdfFilePath);
      }

      // Load PDF document
      const pdfDoc = await PDFLib.PDFDocument.load(pdfBuffer);

      // Get first page
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const { width, height } = firstPage.getSize();

      // Add nomor text to PDF
      firstPage.drawText(`Nomor: ${nomor}`, {
        x: 50,
        y: height - 50,
        size: 12,
        color: PDFLib.rgb(0, 0, 0),
      });

      // Save PDF
      const updatedPdfBytes = await pdfDoc.save();
      return Buffer.from(updatedPdfBytes);
    } catch (error) {
      console.error("Error adding nomor to PDF:", error);
      throw new Error("Failed to add nomor to PDF");
    }
  }

  // Save file to disk
  async saveFile(
    buffer: Buffer,
    filename: string,
    directory: string = this.uploadDir
  ): Promise<string> {
    const filePath = path.join(directory, filename);
    await writeFile(filePath, buffer);
    return filePath;
  }

  // Read file from disk
  async readFile(filePath: string): Promise<Buffer> {
    return await readFile(filePath);
  }

  // Delete file
  async deleteFile(filePath: string): Promise<void> {
    try {
      await unlink(filePath);
    } catch (error) {
      console.error("Error deleting file:", error);
    }
  }
}
