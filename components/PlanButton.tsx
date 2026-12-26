"use client"

import { useAuth } from "@clerk/nextjs"
import { useSubscription } from "@clerk/nextjs/experimental";
import { useUpgradeDialog } from "./UpgradeDialog";

const PlanButton = () => {
  const {orgId,has}=useAuth();
  const payerType=orgId ? "organization" : "user";

  const {data:subscription}=useSubscription({for:payerType});
  const openUpgrade=useUpgradeDialog();

  const paidPlan=subscription?.subscriptionItems.find(
    (item)=>item.status==="active" && !item.plan.isDefault
  )?.plan;

  const isPaid=Boolean(paidPlan);

  return (
    <div>
      PlanButton
    </div>
  )
}

export default PlanButton