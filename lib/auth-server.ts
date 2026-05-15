import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase/admin";

export async function requireUser() {
  const token = cookies().get("stoxvera_session")?.value;
  if (!token) return null;
  try {
    const decoded = await adminAuth.verifySessionCookie(token, true);
    return decoded;
  } catch {
    return null;
  }
}
