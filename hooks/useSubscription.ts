"use client";

import {
  PLAN_LIMITS,
  type PlanLimits,
  type PlanType,
} from "@/lib/subscription-constants";
import { useCurrentPlan } from "@/lib/subscription-utils.client";

export interface UseSubscriptionResult {
  plan: PlanType;
  limits: PlanLimits;
  isLoaded: boolean;
}

export const useSubscription = (): UseSubscriptionResult => {
  const { plan, isLoaded } = useCurrentPlan();

  return {
    plan,
    limits: PLAN_LIMITS[plan],
    isLoaded,
  };
};

export default useSubscription;
