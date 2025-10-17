import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "csv-parse/sync";
import type { Executor } from "../db";
import * as userSchema from "../schemas/user";

const __dirname = dirname(fileURLToPath(import.meta.url));

type Permission = {
  id: number;
  label: string;
  resource: string;
  action: string;
};

const permissions = parse(
  readFileSync(join(__dirname, "data", "permissions.csv")),
  {
    columns: true,
    skip_empty_lines: true,
  }
).map((row: Record<string, string>) => ({
  id: Number.parseInt(row.id, 10),
  label: row.label,
  resource: row.resource,
  action: row.action,
})) as Permission[];

export async function insertPermissions(tx: Executor) {
  try {
    console.log("Insert permissions...");

    await tx
      .insert(userSchema.permissions)
      .values(permissions)
      .onConflictDoNothing();

    console.log("Insert permissions successfully");
  } catch (e) {
    console.error("Failed to insert permissions", e);
  }
}

export async function insertRolePermissions(tx: Executor) {
  try {
    console.log("Insert role permissions...");

    const superAdminRolePermissions = permissions.map((permission) => ({
      roleId: 1,
      permissionId: permission.id,
    }));

    const rolePermissions = [...superAdminRolePermissions];

    await tx
      .insert(userSchema.rolePermissions)
      .values(rolePermissions)
      .onConflictDoNothing();

    console.log("Insert role permissions successfully");
  } catch (e) {
    console.error("Failed to insert role permissions", e);
  }
}
