"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";

export function RequireUser() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);

  useEffect(() => {
    if (!user) router.replace("/register");
  }, [user, router]);

  return null;
}

