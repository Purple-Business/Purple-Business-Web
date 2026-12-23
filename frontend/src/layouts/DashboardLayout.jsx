import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import BottomNavigation from "@/components/navigation/BottomNavigation";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F7F7F8]">
      <BottomNavigation />
      <main className="pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-16">
        <Suspense fallback={<div className="min-h-screen bg-[#F7F7F8]" />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
