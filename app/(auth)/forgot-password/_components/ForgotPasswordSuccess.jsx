'use client'
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ForgotPasswordSuccess({email}) {
  return (
    <div className="text-center flex flex-col items-center gap-4">
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{ background: "oklch(0.97 0.025 70)" }}
      >
        <MailCheck
          className="w-7 h-7"
          style={{ color: "oklch(0.62 0.19 48)" }}
        />
      </div>

      {/* Message */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Check your inbox
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          If an account exists for{" "}
          <span className="font-medium text-foreground">{email}</span>,
          you&apos;ll receive a password reset link shortly. <br />
          <span className="font-medium">Note: Also check spam folder!!</span>
        </p>
      </div>

      {/* Back to login */}
      <Link
        href="/login"
        className="text-sm text-primary font-medium hover:underline"
      >
        <Button variant="secondary">
          Back to sign in
        </Button>
      </Link>
    </div>
  );
}