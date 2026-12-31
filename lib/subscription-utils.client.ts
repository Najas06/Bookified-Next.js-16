"use client";

import { useAuth } from "@clerk/nextjs";
import { PlanType } from "@/lib/subscription-constants";

export const useCurrentPlan = (): {
  plan: PlanType;
  isLoaded: boolean;
} => {
  const { has, isLoaded } = useAuth();

  if (!isLoaded || !has) {
    return { plan: "free", isLoaded };
  }

  if (has({ plan: "pro" })) {
    return { plan: "pro", isLoaded };
  }

  if (has({ plan: "standard" })) {
    return { plan: "standard", isLoaded };
  }

  return { plan: "free", isLoaded };
};
