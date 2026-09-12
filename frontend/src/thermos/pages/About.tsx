import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.location.href = "/?scene=6";
    }
  }, []);

  return null;
}
