"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import TaskDashboard from "@/components/TaskDashboard";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <main className="page">
        <TaskDashboard />
      </main>
    </ProtectedRoute>
  );
}
