import { PlanInterval } from "@prisma/client";

export function getSubscriptionEndDate(
  startDate: Date,
  interval: PlanInterval
): Date | "lifetime" {
  const endDate = new Date(startDate);

  switch (interval) {
    case PlanInterval.oneMonth:
      endDate.setMonth(endDate.getMonth() + 1);
      break;
    case PlanInterval.threeMonths:
      endDate.setMonth(endDate.getMonth() + 3);
      break;
    case PlanInterval.sixMonths:
      endDate.setMonth(endDate.getMonth() + 6);
      break;
    case PlanInterval.oneYear:
      endDate.setFullYear(endDate.getFullYear() + 1);
      break;
    case PlanInterval.twoYears:
      endDate.setFullYear(endDate.getFullYear() + 2);
      break;
    case PlanInterval.threeYears:
      endDate.setFullYear(endDate.getFullYear() + 3);
      break;
    case PlanInterval.fiveYears:
      endDate.setFullYear(endDate.getFullYear() + 5);
      break;
    case PlanInterval.sevenYears:
      endDate.setFullYear(endDate.getFullYear() + 7);
      break;
    case PlanInterval.lifeTime:
      return "lifetime"; // or null, or a far-future date like 9999-12-31
    default:
      throw new Error("Invalid plan interval");
  }

  return endDate;
}
