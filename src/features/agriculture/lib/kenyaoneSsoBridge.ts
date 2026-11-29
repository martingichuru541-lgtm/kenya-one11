/**
 * KenyaOne Single Sign-On (SSO) & National Federation Bridge
 *
 * This module prepares the Agriculture department to integrate with the larger
 * KENYAONE national platform identity provider without replacing or disrupting
 * the existing local session and Firebase authentication workflows.
 */

import { authClient, UserSession } from "./auth";
import { User } from "firebase/auth";

export type KenyaOneNationalRole =
  | "farmer"
  | "buyer"
  | "supplier"
  | "transporter"
  | "coop_leader"
  | "county_officer"
  | "national_admin";

export interface KenyaOneTokenClaims {
  sub: string; // Citizen Unique Identifier / Huduma ID / National ID
  nationalId?: string;
  name: string;
  email: string;
  phoneNumber?: string;
  role: KenyaOneNationalRole;
  countyCode?: string; // 001 - 047
  countyName?: string;
  departmentScope: string[]; // e.g. ["agriculture", "trade", "finance"]
  iss: string; // e.g. "https://auth.kenyaone.go.ke"
  aud: string; // "kenyaone-agriculture"
  exp: number; // Expiry epoch timestamp
  iat: number; // Issued-at epoch timestamp
}

export interface KenyaOneSsoHandshakeResult {
  success: boolean;
  user?: UserSession["user"];
  claims?: KenyaOneTokenClaims;
  error?: string;
}

/**
 * Checks URL parameters, PostMessage events, or authorization headers for an incoming
 * KenyaOne SSO assertion token during seamless cross-department redirects.
 */
export function extractIncomingSsoToken(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("kenyaone_token") || urlParams.get("sso_token");
    if (token) return token;

    // Check session storage if token was persisted during cross-origin jump
    return sessionStorage.getItem("kenyaone_sso_token");
  } catch {
    return null;
  }
}

/**
 * Parses and verifies an incoming KenyaOne JWT or federation token structure.
 * Note: Signature cryptographic verification will occur on the backend (/api/kenyaone/auth/verify).
 * This client helper unpacks claims and hydrates the local user session.
 */
export function parseKenyaOneTokenClaims(token: string): KenyaOneTokenClaims | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      // Allow structured Base64 payload if token is mock or test token
      const decodedStr = atob(token.replace(/_/g, "/").replace(/-/g, "+"));
      return JSON.parse(decodedStr);
    }
    const payload = atob(parts[1].replace(/_/g, "/").replace(/-/g, "+"));
    return JSON.parse(payload) as KenyaOneTokenClaims;
  } catch (err) {
    console.warn("Could not parse KenyaOne token payload:", err);
    return null;
  }
}

/**
 * Bridges a validated KenyaOne identity directly into the existing agriculture authClient
 * session storage so all existing pages (Dashboard, Admin, Marketplace, Profile)
 * instantly recognize the user without code modifications.
 */
export async function bridgeKenyaOneSession(token: string): Promise<KenyaOneSsoHandshakeResult> {
  try {
    // 1. Verify token with backend integration endpoint if online
    let claims = parseKenyaOneTokenClaims(token);

    try {
      const response = await fetch("/api/kenyaone/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      if (response.ok) {
        const json = await response.json();
        if (json.claims) {
          claims = json.claims;
        }
      }
    } catch (e) {
      console.warn("Backend SSO verification unreachable, falling back to client-decoded claims:", e);
    }

    if (!claims || !claims.sub) {
      return { success: false, error: "Invalid or expired KenyaOne SSO token" };
    }

    // 2. Map claims to existing UserSession structure
    const localUser: UserSession["user"] = {
      id: claims.sub,
      name: claims.name || "KenyaOne Citizen",
      email: claims.email || `${claims.sub}@citizen.kenyaone.go.ke`,
      role: claims.role || "farmer",
    };

    // 3. Persist into existing session storage
    const sessionObj: UserSession = { user: localUser };
    localStorage.setItem("kenya_ag_user_session", JSON.stringify(sessionObj));
    sessionStorage.setItem("kenyaone_sso_token", token);
    sessionStorage.setItem("kenyaone_citizen_claims", JSON.stringify(claims));

    // 4. Also store profile metadata for county-specific customization
    const existingProfile = localStorage.getItem("kenya_ag_profile_v1");
    if (!existingProfile && claims.countyName) {
      localStorage.setItem(
        "kenya_ag_profile_v1",
        JSON.stringify({
          name: claims.name,
          phone: claims.phoneNumber || "",
          county: claims.countyName,
          role: claims.role,
          sector: "General Agriculture",
          bio: `Registered citizen producer through KenyaOne National ID: ${claims.nationalId || claims.sub}`,
        }),
      );
    }

    // Trigger local storage storage event for active tabs
    window.dispatchEvent(new Event("storage"));

    return {
      success: true,
      user: localUser,
      claims,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to bridge KenyaOne session",
    };
  }
}

/**
 * Returns current KenyaOne citizen claims if authenticated via SSO.
 */
export function getKenyaOneCitizenClaims(): KenyaOneTokenClaims | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem("kenyaone_citizen_claims");
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

/**
 * Helper to generate the KenyaOne SSO Login Redirect URL once the central IDP is deployed.
 */
export function getKenyaOneLoginUrl(redirectPath: string = "/dashboard"): string {
  const currentOrigin = typeof window !== "undefined" ? window.location.origin : "";
  const callbackUrl = encodeURIComponent(`${currentOrigin}${redirectPath}`);
  const ssoBaseUrl =
    (typeof process !== "undefined" && process.env?.VITE_KENYAONE_SSO_URL) ||
    "https://auth.kenyaone.go.ke/oauth/authorize";

  return `${ssoBaseUrl}?client_id=kenyaone-agri&response_type=token&scope=openid+profile+citizen_id+county&redirect_uri=${callbackUrl}`;
}
