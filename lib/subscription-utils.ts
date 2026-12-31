import { auth } from "@clerk/nextjs/server";
import { PlanType } from "@/lib/subscription-constants";

export const getCurrentPlan = async (): Promise<PlanType> => {
  const { has } = await auth();

  if (has({ plan: "pro" })) return "pro";
  if (has({ plan: "standard" })) return "standard";
  return "free";
};
