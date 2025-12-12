import cron from "node-cron";
import { createDailyZip } from "../services/zip-service.js";

cron.schedule("59 23 * * *", async () => {
  try {
    const path = await createDailyZip();
    console.log(`Backup created at: ${path}`);
  } catch (err) {
    console.error("Backup failed:", err);
  }
});
