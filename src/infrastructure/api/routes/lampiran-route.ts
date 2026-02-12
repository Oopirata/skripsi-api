import { Elysia, t } from 'elysia'
import { jwtPlugin } from '../../../utils/jwt';
import { authorize, requireRole } from '../../../utils/auth';
import { MinioService } from '../../../domain/persuratan/services/minio-service';
import { Logger, loggerPlugin, WithAsyncLogging, WithLogging } from '../../../utils/logger';
import { stringify } from "querystring";
import { createResponse } from '../../../utils/responseHelper';

// @WithLogging()
function extractFileName(re_prefix :string, input: string) {
  try {
    // Decode URL encoding 
    const decoded = decodeURIComponent(input);

    // Regex (after /[re_prefix]/(catch this)/auth [rest (skipped)]
    // const match = decoded.match(/\/lampiran\/([^\/\?]+\.pdf)/i);
    const regex_pattern = `\/${re_prefix}\/([^\/?]+\\..*?)\\?`;
    Logger.Log(regex_pattern);
    const regex = new RegExp(regex_pattern, "i");
    const match = decoded.match(regex);
    Logger.Log(match)
    return match ? match[1] : "";
  } catch (err) {
    console.error("Invalid URL:", err);
    return "";
  }
}

export const lampiranPlugin = new Elysia ({ prefix: "/v2" })
  .use(jwtPlugin)
  .use(loggerPlugin)
  .guard({
    beforeHandle: async ({ set, jwt, cookie}) => {
      // return await authorize(jwt, cookie)
    },
  })
  .get("/lampiran", async ({params, body, query, set, log}) => {
    let name = query.filename;

    if (name.startsWith("http")) {
      let extractedFileName = extractFileName("lampiran", name);

      if (extractedFileName == "") {
        return createResponse(400, `Bad Filename: ${name}`)
      }

      name = extractedFileName;
    }
    log(name)

    // request to minio
    let {stat, stream} = await MinioService.getFileStream("lampiran/" + name);

    // Set headers
    set.headers = {
      'Content-Type': stat.metaData?.['content-type'] || 'application/octet-stream',
      'Content-Length': stat.size.toString(),
      'Content-Disposition': `inline; filename="${name}"`,
    };

    log(`SERVING FILE ${ stat.etag}`);

    return stream;
  }, {
    query: t.Object({
      filename: t.String()
    })
  })
.get("/ttd", async ({params, body, query, set, log}) => {
    let name = query.filename;
    log("HIT")

    if (name.startsWith("http")) {
      let extractedFileName = extractFileName("signature", name);

      log(extractedFileName)

      if (extractedFileName == "") {
        return createResponse(400, `Bad Filename: ${name}`)
      }

      name = extractedFileName;
    }

    // request to minio
    let {stat, stream} = await MinioService.getFileStream("signature/" + name);

    // Set headers
    set.headers = {
      'Content-Type': stat.metaData?.['content-type'] || 'application/octet-stream',
      'Content-Length': stat.size.toString(),
      'Content-Disposition': `inline; filename="${name}"`,
    };

    log(`SERVING FILE ${ stat.etag}`);

    return stream;
  }, {
    query: t.Object({
      filename: t.String()
    })
  });