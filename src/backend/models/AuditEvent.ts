export type AuditAction =
  | "VIEW_PORTFOLIO"
  | "VIEW_LOAN"
  | "EXPORT_PDF";

export interface AuditEvent {
  timestamp: string;
  user: string;
  action: AuditAction;
  entityId?: string;
}
