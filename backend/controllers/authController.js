import multer from "multer";
import AWS from "aws-sdk";
import dotenv from "dotenv";
import crypto from "crypto";
import util from "util";

dotenv.config();

const storage = multer.memoryStorage();
export const upload = multer({ storage });

const s3 = new AWS.S3({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

export async function uploadToS3(buffer, filename, mimetype) {
  const params = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: filename,
    Body: buffer,
    ContentType: mimetype,
    ACL: "public-read",
  };
  const upload = util.promisify(s3.upload.bind(s3));
  const result = await upload(params);
  return result.Location; // public URL
}

export function randomFilename(originalName) {
  const ext = originalName.split(".").pop();
  const rnd = crypto.randomBytes(12).toString("hex");
  return `${Date.now()}-${rnd}.${ext}`;
}
