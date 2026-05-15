"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { clientAuth } from "@/lib/firebase/client";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const onSignup = async () => {
    const cred = await createUserWithEmailAndPassword(clientAuth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await sendEmailVerification(cred.user);
    await fetch("/api/auth/register", { method: "POST", body: JSON.stringify({ uid: cred.user.uid, name, email, role: "USER" }) });
    setMessage("Account created. Please verify your email.");
  };

  return (
    <div className="max-w-md mx-auto glass p-6 space-y-3">
      <h1 className="text-2xl font-bold">Create Account</h1>
      <input className="w-full bg-white/10 p-2 rounded" placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} />
      <input className="w-full bg-white/10 p-2 rounded" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      <input className="w-full bg-white/10 p-2 rounded" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
      <Button onClick={onSignup}>Sign up</Button>
      {message && <p className="text-emerald-300 text-sm">{message}</p>}
    </div>
  );
}
