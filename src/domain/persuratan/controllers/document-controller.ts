import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { DisposisiService } from "../services/disposisi-service";
import { DocumentService } from "../services/document-service";

export class DocumentController {
  private documentService: DocumentService;

  constructor(documentService: DocumentService) {
    this.documentService = documentService;
  }

  // Handler for GET /pengajuan/surat-keluar/:id/attachments
  // public getSuratKeluarAttachments = async ({ params: { id }, set }) => {
  //     // Implement logic to get attachments for surat keluar by id
  //     // Example:
  //     // return this.suratKeluarController.getAttachments(parseInt(id), set);
  //     set.status = 501;
  //     return { message: 'Not implemented' };
  // };

  public convertToPdf = async (request: any, set: any) => {
    const formData = await request.formData();

    // Get template file
    const docxFile = formData.get("file") as File;
    if (!docxFile || !(docxFile instanceof Blob)) {
      set.status = 400;
      return { message: "No DOCX file provided" };
    }
    if (
      docxFile.type !==
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      set.status = 400;
      return { message: "Invalid file type. Only DOCX files are allowed." };
    }
    try {
      const fileArrayBuffer = await docxFile.arrayBuffer();
      const nodeBuffer = Buffer.from(fileArrayBuffer);
      const pdfBuffer = await this.documentService.convertDocxToPdf(nodeBuffer);
      const filename = this.documentService.generateFileName(
        docxFile.name,
        ".pdf"
      );
      const filePath = await this.documentService.saveFile(pdfBuffer, filename);

      return createResponse(
        200,
        "File converted successfully",
        { filePath },
        set
      );
    } catch (error) {
      handleError(error, set);
    }
  };
  // Handler for POST /document/add-digital-signature
  public addDigitalSignature = async (request: any, set: any) => {
    const formData = await request.formData();
    // Get PDF file
    const pdfFile = formData.get("file") as File;
    if (!pdfFile || !(pdfFile instanceof Blob)) {
      set.status = 400;
      return { message: "No PDF file provided" };
    }
    if (
      pdfFile.type !== "application/pdf" &&
      pdfFile.type !==
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      set.status = 400;
      return { message: "Invalid file type. Only PDF files are allowed." };
    }
    // Get signature data
    const signatureData = formData.get("signatureData");
    if (!signatureData || typeof signatureData !== "string") {
      set.status = 400;
      return { message: "No signature data provided" };
    }
    try {
      
      const fileArrayBuffer = await pdfFile.arrayBuffer();
      const nodeBuffer = Buffer.from(fileArrayBuffer);
      console.log(JSON.parse(signatureData))
      const signedPdfBuffer = await this.documentService.addDigitalSignature(
        nodeBuffer,
        JSON.parse(signatureData)
      );
      console.log("masuk")
      // console.log(filename)
      const filename = this.documentService.generateFileName(
        pdfFile.name,
        ".pdf"
      );
      const filePath = await this.documentService.saveFile(
        signedPdfBuffer,
        filename
      );
      set.status = 200;
      return { message: "File uploaded successfully", filePath };
    } catch (error) {
      handleError(error, set);
    }
  };

  // Handler for POST /document/upload-processed
  // public uploadProcessedDocument = async ({ request, set }) => {
  //     // Implement logic to upload processed document with metadata
  //     set.status = 501;
  //     return { message: 'Not implemented' };
  // };

  // Handler for GET /document/download/:fileId
  // public downloadFile = async ({ params: { fileId }, set }) => {
  //     // Implement logic to download file by fileId
  //     set.status = 501;
  //     return { message: 'Not implemented' };
  // };
}
