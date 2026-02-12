import { createResponse, handleError } from "../../../utils/responseHelper";
import path from "path";
import fs from "fs/promises";
import { existsSync } from "fs";
import { file } from "bun";
import { MasterSuratService } from "../services/master-surat-service";

export class MasterSuratController {
    constructor(
        private readonly masterSuratService: MasterSuratService 
    ) {}

    public async createMasterSurat(request: any, set: any) {
        try {
            // Create uploads directory if it doesn't exist
            const uploadsDir = path.join(process.cwd(), 'uploads', 'templates');
            const uploadsDirIcon = path.join(process.cwd(), 'public', 'icons');
            await fs.mkdir(uploadsDir, { recursive: true });
            await fs.mkdir(uploadsDirIcon, { recursive: true });

            const formData = await request.formData();

            // Get JSON data
            const dataString = formData.get('data') as string;
            const data = JSON.parse(dataString);

            // Get template file
            const templateFile = formData.get('template') as File;

            if (!templateFile || !(templateFile instanceof Blob)) {
                throw new Error('No template file provided');
            }

            // Get Icon file
            const iconFile = formData.get('icon') as File;
            if (!iconFile || !(iconFile instanceof File)) {
                throw new Error('No icon file provided');
            }

            // Generate unique filename
            const timestamp = Date.now();
            let randomString = Math.random().toString(36).substring(7);
            let filename = `template_${timestamp}_${randomString}.json`;
            const filepath = path.join(uploadsDir, filename);

            // Save template to file
            await Bun.write(filepath, templateFile);

            randomString = Math.random().toString(36).substring(7);
            const iconExtension = iconFile.name.split('.').pop() || 'png';
            filename = `template_${timestamp}_${randomString}.${iconExtension}`;
            const filePathIcon = path.join(uploadsDirIcon, filename);

            await Bun.write(filePathIcon, await iconFile.arrayBuffer());

            const dataSavedToDB = {
                idSurat: data.id_surat,
                namaSurat: data.nama_surat,
                template: filepath,
                icon: `public/icons/${filename}`,
                description: data.description
            };

            const result = await this.masterSuratService.create(dataSavedToDB);
            set.status = 201;
            return createResponse(201, "Master Surat created successfully", result);

        } catch (err) {
            console.log(err);
            return handleError(err, set);
        }
    }

    public async getAllMasterSurat(set: any) {
        try {
            const result = await this.masterSuratService.getAll();

            if (!result) {
                set.status = 404;
                return createResponse(404, "Master Surat not found");
            }

            return createResponse(200, "Master Surat found successfully", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getTemplate(idSurat: string, set: any) {
        try {
            const result = await this.masterSuratService.getMasterSuratById({ idSurat: idSurat });
            const filePath = result.template;

            if (!existsSync(filePath)) {
                return new Response('Template not found', { status: 404 });
            }

            return Bun.file(filePath);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getMasterSurat(idSurat: string, set: any) {
        try {
            const result = await this.masterSuratService.getMasterSuratById({ idSurat: idSurat });

            if (!result) {
                set.status = 404;
                return createResponse(404, "Master Surat not found");
            }

            return createResponse(200, "Master Surat found successfully", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async updateSurat(idSurat: string, options: { namaSurat: string }, set: any) {
        try {
            const result = await this.masterSuratService.updateSuratById({ idSurat: idSurat, namaSurat: options.namaSurat });

            if (!result) {
                set.status = 500;
                return createResponse(500, "Internal Server Error: Update failed");
            }
            set.status = 200;
            return createResponse(200, "Master Surat updated successfully", result);
        } catch (err: any) {
            console.log(err);
            return handleError(err, set);
        }
    }

    public async deleteMasterSurat(idSurat: string, set: any) {
        try {
            const result = await this.masterSuratService.deleteMasterSuratById({ idSurat: idSurat });

            if (!result) {
                set.status = 404;
                return createResponse(404, "Master Surat not found or deletion failed");
            }
            set.status = 200;
            return createResponse(200, "Master Surat deleted successfully", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }
}