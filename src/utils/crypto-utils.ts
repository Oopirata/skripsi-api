import crypto from "node:crypto";

export async function encrypt() {

}

export async function decrypt_surat_id(ct: string) {
  try {
    if (!ct.includes("-")) {
      return undefined;
    }

    const parts = ct.split("-");
    if (parts.length !== 2) {
      return undefined;
    }

    const [pertama, kedua] = parts;
    console.log("Split parts:", {
      pertama: pertama?.substring(0, 20) + "...",
      kedua: kedua?.substring(0, 20) + "...",
    });
    const normalizedCiphertext = pertama.replace(/sl4shbR0/g, "/");
    const normalizedIvBase64 = kedua.replace(/sl4shbR0/g, "/");

    //add verify hash
    const subtle = crypto.webcrypto.subtle;
    const keyString = "apps-persuratan!";
    const keyBuffer = Buffer.from(keyString.padEnd(32, "0"), "utf-8");

    const cryptoKey = await subtle.importKey(
      "raw",
      keyBuffer,
      { name: "AES-CBC" },
      false,
      ["encrypt", "decrypt"]
    );

    // convert ciphertext base64 ke Uint8Array
    const encryptedBytes = Uint8Array.from(atob(normalizedCiphertext), (c) =>
      c.charCodeAt(0)
    );
    const iv = Uint8Array.from(atob(normalizedIvBase64), (c) =>
      c.charCodeAt(0)
    );

    const decryptedData = await subtle.decrypt(
      {
        name: "AES-CBC",
        iv: iv,
      },
      cryptoKey,
      encryptedBytes
    );

    const decoder = new TextDecoder();
    const decryptedMessage = decoder.decode(decryptedData);

    return decryptedMessage;
  } catch (err: any) {
    return undefined;
  }
}
