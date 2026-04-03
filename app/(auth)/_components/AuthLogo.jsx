'use client'
import Link from "next/link";
import FlameIcon from "@/components/ui/flame-icon";

export function AuthLogo() {
  return (
    <div className="flex justify-center">
      <Link href="/" className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl  flex items-center justify-center">
          <FlameIcon />
        </div>
        <span className="text-lg font-semibold tracking-tight text-foreground">
          NextFire
        </span>
      </Link>
    </div>
  );
}