"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/?scene=6");
  }, [router]);
  return null;
}
