"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    router.replace(user ? "/dashboard" : "/login");
  }, [user, loading, router]);

  return (
    <div className="page-center">
      <div className="status-card">
        <div className="spinner" aria-hidden="true" />
        <p>Loading Task Manager...</p>
      </div>
    </div>
  );
}
