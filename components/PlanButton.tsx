
"use client"

import { useAuth } from "@clerk/nextjs"
import {
  SubscriptionDetailsButton,
  useSubscription,
} from "@clerk/nextjs/experimental"

import { useUpgradeDialog } from "./UpgradeDialog"
import { Button } from "./ui/button"

const PlanButton = () => {
  const { orgId, has } = useAuth()

  const payerType = orgId ? "organization" : "user"

  const { data: subscription } = useSubscription({
    for: payerType,
  })

  const openUpgrade = useUpgradeDialog()

  const paidPlan = subscription?.subscriptionItems?.find(
    (item) =>
      item.status === "active" &&
      item.plan &&
      !item.plan.isDefault
  )?.plan

  const isPaid = Boolean(paidPlan)

  const canManage =
    isPaid &&
    (!orgId || has?.({ permission: "org:sys_billing:manage" }))

  const planButton = (
    <Button
      type="button"
      onClick={isPaid ? undefined : () => openUpgrade()}
      className="flex h-full items-center px-3 font-medium text-muted-foreground bg-black transition-colors hover:bg-neutral-900"
    >
      {paidPlan?.name ?? "Free"}
    </Button>
  )

  return (
    <div className="flex h-8 items-center overflow-hidden rounded-full border border-white/10 bg-white/3 text-xs">

      {canManage ? (
        <SubscriptionDetailsButton for={payerType}>
          {planButton}
        </SubscriptionDetailsButton>
      ) : (
        planButton
      )}

      {!isPaid && (
        <Button
          type="button"
          onClick={() => openUpgrade()}
          className="h-full border border-white/10 px-3 font-medium text-primary transition-colors bg-black hover:bg-neutral-900"
        >
          Upgrade
        </Button>
      )}

    </div>
  )
}

export default PlanButton
