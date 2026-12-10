"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="page-center">
        <div className="status-card">
          <div className="spinner" aria-hidden="true" />
          <p>Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="page-center">
        <div className="status-card">
          <div className="spinner" aria-hidden="true" />
          <p>Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return <AuthForm mode="signup" />;
}
