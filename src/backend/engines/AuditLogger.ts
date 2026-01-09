import fs from "fs";
import path from "path";
import { AuditEvent } from "../models/AuditEvent";

const auditFilePath = path.join(
  process.cwd(),
  "audit-log.json"
);

export const logAuditEvent = (event: AuditEvent) => {
  let events: AuditEvent[] = [];

  if (fs.existsSync(auditFilePath)) {
    events = JSON.parse(fs.readFileSync(auditFilePath, "utf-8"));
  }

  events.push(event);

  fs.writeFileSync(auditFilePath, JSON.stringify(events, null, 2));
};
