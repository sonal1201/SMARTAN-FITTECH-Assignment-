import fs from "fs";
import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";
dotenv.config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendBackupEmail(zipPath) {
  try {
    const msg = {
      to: process.env.EMAIL_TO,
      from: process.env.EMAIL_FROM,
      subject: `Daily DB Backup - ${new Date().toISOString().split("T")[0]}`,
      text: "Your daily database backup is attached.",
      attachments: [
        {
          content: Buffer.from(fs.readFileSync(zipPath)).toString("base64"),
          filename: zipPath.split("/").pop(),
          type: "application/zip",
          disposition: "attachment",
        },
      ],
    };

    await sgMail.send(msg);

    console.log("Backup email sent with SendGrid!");
  } catch (err) {
    console.error("SendGrid email failed:", err);
  }
}
