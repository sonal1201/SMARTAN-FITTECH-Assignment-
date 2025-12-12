import cron from "node-cron";
import { createDailyZip } from "../services/zip-service.js";
import { sendBackupEmail } from "../services/email-service.js";

cron.schedule("59 23 * * *", async () => {
  try {
    const path = await createDailyZip();
    console.log(`Backup created at: ${path}`);
    await sendBackupEmail(path);
    console.log("EMAIL SENT");
  } catch (err) {
    console.error("Backup failed:", err);
  }
});
