"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { clientAuth } from "@/lib/firebase/client";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const establishSession = async () => {
    const idToken = await clientAuth.currentUser?.getIdToken(true);
    if (!idToken) throw new Error("Missing token");
    await fetch("/api/auth/session", { method: "POST", body: JSON.stringify({ idToken }) });
  };

  const emailLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(clientAuth, email, password);
      await establishSession();
      router.push("/dashboard");
    } catch {
      setError("Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(clientAuth, new GoogleAuthProvider());
      await establishSession();
      router.push("/dashboard");
    } catch {
      setError("Google login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="max-w-md mx-auto glass p-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <h1 className="text-2xl font-bold">Login to StoxVera</h1>
      <input className="w-full bg-white/10 p-2 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="w-full bg-white/10 p-2 rounded" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <Button type="button" onClick={emailLogin} disabled={loading}>{loading ? "Please wait..." : "Login"}</Button>
      <Button type="button" className="bg-white/10" onClick={googleLogin} disabled={loading}>Continue with Google</Button>
    </form>
  );
}
