import { Suspense } from "react";
import UserGreeting from "@/components/UserGreeting";

const DashboardPage = () => {
  return (
    <Suspense fallback={<div className="p-5">Loading...</div>}>
      <UserGreeting />
    </Suspense>
  );
};

export default DashboardPage;