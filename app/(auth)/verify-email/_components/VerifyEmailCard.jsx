'use client'
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthProvider";
import { MailCheck, Loader2 } from "lucide-react";

export function VerifyEmailCard() {
  const { reLoadUser, resendVerification, user, loading } = useAuth()
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      {/* Icon */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ background: "oklch(0.97 0.025 70)" }}
      >
        <MailCheck
          className="w-8 h-8"
          style={{ color: "oklch(0.62 0.19 48)" }}
        />
      </div>

      {/* Heading + description */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Verify your email
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We sent a verification link to{" "}
          <span className="font-medium text-foreground">{user?.email}</span>.
          Click the link in that email to continue.
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-3 w-full">
        {/* Primary — check if verified */}
        <Button
          onClick={reLoadUser}
          disabled={loading}
          className="h-11 rounded-xl text-sm font-medium bg-primary hover:bg-primary/90 text-white"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "I've verified my email"
          )}
        </Button>

        {/* Secondary — resend */}
        <Button
          variant="outline"
          onClick={resendVerification}
          disabled={loading}
          className="h-11 rounded-xl text-sm font-medium border-border hover:border-primary/30"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Resend verification email"
          )}
        </Button>
      </div>

      {/* Help text */}
      <p className="text-xs text-muted-foreground leading-relaxed">
        Can&apos;t find it? Check your spam folder.
      </p>
    </div>
  );
}