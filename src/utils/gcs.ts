// import { Storage } from '@google-cloud/storage';

// // Initialize Google Cloud Storage Client
// const storage = new Storage({
//   projectId: process.env.GCLOUD_PROJECT_ID,
//   keyFilename: process.env.GCLOUD_KEY_FILE, // Path to your service account key file
// });

// const bucketName = 'ta_persuratan_fsm';
// const bucket = storage.bucket(bucketName);

// export async function uploadLargeFile(file: File, fileName: string) {
//   try {
//     const fileBuffer = await file.arrayBuffer();
//     const buffer = Buffer.from(fileBuffer);

//     // Calculate chunks
//     const chunkSize = 5 * 1024 * 1024; // 5MB
//     const totalChunks = Math.ceil(buffer.length / chunkSize);

//     const fileHandle = bucket.file(fileName);
//     const writeStream = fileHandle.createWriteStream({
//       resumable: true,
//       contentType: file.type,
//     });

//     for (let i = 0; i < totalChunks; i++) {
//       const start = i * chunkSize;
//       const end = Math.min(start + chunkSize, buffer.length);
//       const chunk = buffer.slice(start, end);

//       writeStream.write(chunk);

//       // Log progress
//       const progress = ((i + 1) / totalChunks) * 100;
//       console.log(`Upload progress: ${progress.toFixed(2)}%`);
//     }

//     writeStream.end();

//     // Wait for the file to finish uploading
//     await new Promise((resolve, reject) => {
//       writeStream.on('finish', resolve);
//       writeStream.on('error', reject);
//     });

//     return {
//       success: true,
//       fileName,
//       size: buffer.length,
//       location: `https://storage.googleapis.com/${bucketName}/${fileName}`,
//     };

//   } catch (error) {
//     console.error('Upload error:', error);
//     throw error;
//   }
// }

// // Helper function for smaller files (< 5MB)
// export async function uploadSmallFile(file: File, fileName: string) {
//   // try {
//   //   const fileBuffer = await file.arrayBuffer()
//   //   const buffer = Buffer.from(fileBuffer);

//   //   const fileHandle = bucket.file(fileName);
//   //   await fileHandle.save(buffer, {
//   //     contentType: file.type,
//   //   });

//   //   console.log("success")

//   // } catch (error) {
//   //   console.error('Upload error:', error);
//   //   throw error;
//   // }
// }