import type { Role } from "@prisma/client";

export function isEditorOrAdmin(role: Role | string | undefined): boolean {
  return role === "ADMIN" || role === "EDITOR";
}

export function isCorrespondentOrStaff(role: Role | string | undefined): boolean {
  return (
    role === "CORRESPONDENT" ||
    role === "EDITOR" ||
    role === "ADMIN"
  );
}
