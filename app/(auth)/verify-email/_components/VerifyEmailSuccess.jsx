'use client'
import { auth } from "@/lib/firebase/client";
import { onAuthStateChanged } from "firebase/auth";
import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function VerifyEmailSuccess() {
  const router = useRouter()
  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, (u)=>{
        if(u.emailVerified){
          router.replace('/dashboard')
        }
    })
    return () => unsubscribe()
  },[router])
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {/* Icon */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ background: "oklch(0.95 0.05 145)" }}
      >
        <CheckCircle2
          className="w-8 h-8"
          style={{ color: "oklch(0.50 0.17 145)" }}
        />
      </div>

      {/* Message */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Email verified!
        </h2>
        <p className="text-sm text-muted-foreground">
          Taking you to your dashboard...
        </p>
      </div>
    </div>
  );
}