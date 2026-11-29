/**
 * Role-Based Access Control (RBAC) & Permissions Architecture
 *
 * Designed for the KenyaOne Agriculture Department to enforce enterprise-grade
 * access tiers across smallholders, commercial off-takers, input suppliers,
 * logistics transporters, cooperative managers, and government administrators.
 */

import { authClient, UserSession } from "./auth";

export type UserRole =
  | "farmer"
  | "buyer"
  | "supplier"
  | "transporter"
  | "coop_leader"
  | "county_officer"
  | "admin"
  | "national_admin";

export type Permission =
  | "view_marketplace"
  | "create_listing"
  | "manage_own_listings"
  | "approve_listings"
  | "record_harvest"
  | "access_farm_erp"
  | "access_coop_aggregation"
  | "manage_chama_members"
  | "submit_weather_event"
  | "verify_subsidies"
  | "dispatch_logistics"
  | "access_admin_portal"
  | "export_department_data"
  | "audit_system_logs";

/**
 * Granular Role-to-Permissions Mapping
 */
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  farmer: [
    "view_marketplace",
    "create_listing",
    "manage_own_listings",
    "record_harvest",
    "access_farm_erp",
    "submit_weather_event",
  ],
  buyer: [
    "view_marketplace",
    "manage_own_listings",
    "submit_weather_event",
  ],
  supplier: [
    "view_marketplace",
    "create_listing",
    "manage_own_listings",
    "verify_subsidies",
  ],
  transporter: [
    "view_marketplace",
    "dispatch_logistics",
    "submit_weather_event",
  ],
  coop_leader: [
    "view_marketplace",
    "create_listing",
    "manage_own_listings",
    "record_harvest",
    "access_farm_erp",
    "access_coop_aggregation",
    "manage_chama_members",
    "submit_weather_event",
    "verify_subsidies",
  ],
  county_officer: [
    "view_marketplace",
    "approve_listings",
    "access_farm_erp",
    "access_coop_aggregation",
    "submit_weather_event",
    "verify_subsidies",
    "export_department_data",
  ],
  admin: [
    "view_marketplace",
    "create_listing",
    "manage_own_listings",
    "approve_listings",
    "record_harvest",
    "access_farm_erp",
    "access_coop_aggregation",
    "manage_chama_members",
    "submit_weather_event",
    "verify_subsidies",
    "dispatch_logistics",
    "access_admin_portal",
    "export_department_data",
    "audit_system_logs",
  ],
  national_admin: [
    "view_marketplace",
    "create_listing",
    "manage_own_listings",
    "approve_listings",
    "record_harvest",
    "access_farm_erp",
    "access_coop_aggregation",
    "manage_chama_members",
    "submit_weather_event",
    "verify_subsidies",
    "dispatch_logistics",
    "access_admin_portal",
    "export_department_data",
    "audit_system_logs",
  ],
};

/**
 * Normalizes any role string from local session, Firebase, or KenyaOne token to a valid UserRole.
 */
export function normalizeRole(roleString?: string): UserRole {
  if (!roleString) return "farmer";
  const lower = roleString.toLowerCase().trim();
  if (lower.includes("national") && lower.includes("admin")) return "national_admin";
  if (lower.includes("admin")) return "admin";
  if (lower.includes("county") || lower.includes("officer") || lower.includes("ministry")) return "county_officer";
  if (lower.includes("coop") || lower.includes("chama") || lower.includes("leader") || lower.includes("society")) return "coop_leader";
  if (lower.includes("transport") || lower.includes("logistics")) return "transporter";
  if (lower.includes("supplier") || lower.includes("input") || lower.includes("dealer")) return "supplier";
  if (lower.includes("buyer") || lower.includes("offtaker") || lower.includes("trader")) return "buyer";
  return "farmer";
}

/**
 * Checks whether a given role has a specific permission.
 */
export function hasPermission(role: string, permission: Permission): boolean {
  const norm = normalizeRole(role);
  const permissions = ROLE_PERMISSIONS[norm] || [];
  return permissions.includes(permission);
}

/**
 * Returns all permissions assigned to a given role.
 */
export function getPermissionsForRole(role: string): Permission[] {
  const norm = normalizeRole(role);
  return ROLE_PERMISSIONS[norm] || [];
}

/**
 * React hook to evaluate current authenticated user permissions.
 */
export function useRbac() {
  const { data: session } = authClient.useSession();
  const currentRole = normalizeRole(session?.user?.role);
  const permissions = getPermissionsForRole(currentRole);

  const can = (permission: Permission): boolean => {
    return permissions.includes(permission);
  };

  return {
    role: currentRole,
    permissions,
    can,
    isAdmin: currentRole === "admin" || currentRole === "national_admin",
    isCountyOfficer: currentRole === "county_officer" || currentRole === "admin" || currentRole === "national_admin",
    isCoopLeader: currentRole === "coop_leader" || currentRole === "admin" || currentRole === "national_admin",
  };
}
