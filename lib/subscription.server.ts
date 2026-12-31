import { getCurrentPlan } from "@/lib/subscription-utils";
import { PlanType } from "@/lib/subscription-constants";

export const getUserPlan = async (): Promise<PlanType> => {
  return getCurrentPlan();
};
