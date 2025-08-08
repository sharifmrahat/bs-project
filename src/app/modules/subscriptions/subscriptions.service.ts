import httpStatus from "http-status";
import prismaClient from "../../../shared/prisma-client";
import {
  PaymentStatus,
  Subscription,
  SubscriptionStatus,
} from "@prisma/client";
import ApiError from "../../../utils/api-error";
import { getSubscriptionEndDate } from "../../../helpers/get-plan-endDate";

const insertSubscription = async (
  userId: string,
  planId: string
): Promise<Subscription> => {
  const existingSubscription = await prismaClient.subscription.findFirst({
    where: { planId, userId },
  });

  if (existingSubscription) {
    throw new ApiError(
      httpStatus.CONFLICT,
      "You've already subscribed to this plan"
    );
  }

  const findPlan = await prismaClient.plan.findUnique({
    where: { id: planId },
  });

  if (!findPlan)
    throw new ApiError(httpStatus.NOT_FOUND, "Selected plan is not found");

  const data = {
    planId,
    userId,
    status: SubscriptionStatus.pending,
    startDate: new Date(),
    endDate: getSubscriptionEndDate(new Date(), findPlan.interval),
    nextBillingDate: getSubscriptionEndDate(new Date(), findPlan.interval),
    isActive: true,
  };

  const result = await prismaClient.$transaction(async (tx) => {
    const createdSubscription = await tx.subscription.create({
      data,
    });

    await tx.payment.create({
      data: {
        subscriptionId: createdSubscription.id,
        amount: findPlan.price,
        status: PaymentStatus.paid,
        userId: createdSubscription.userId,
        //TODO: Implement payment gateway logic
      },
    });

    return createdSubscription;
  });

  return result;
};

const updateSubscription = async (
  id: string,
  payload: Partial<Subscription>
): Promise<Subscription> => {
  const exist = await prismaClient.subscription.findUnique({ where: { id } });
  if (!exist)
    throw new ApiError(httpStatus.NOT_FOUND, "Subscription not found");

  const updated = await prismaClient.subscription.update({
    where: { id },
    data: payload,
  });
  return updated;
};

const deleteSubscription = async (id: string): Promise<Subscription> => {
  const exist = await prismaClient.subscription.findUnique({ where: { id } });
  if (!exist)
    throw new ApiError(httpStatus.NOT_FOUND, "Subscription not found");

  const deleted = await prismaClient.subscription.delete({ where: { id } });
  return deleted;
};

const findOneSubscription = async (id: string): Promise<Subscription> => {
  const data = await prismaClient.subscription.findUnique({
    where: { id },
    include: { user: true, plan: true, payments: true },
  });

  if (!data) throw new ApiError(httpStatus.NOT_FOUND, "Subscription not found");
  return data;
};

const findSubscriptions = async (): Promise<Subscription[]> => {
  return prismaClient.subscription.findMany({
    include: { user: true, plan: true, payments: true },
  });
};

export const SubscriptionService = {
  insertSubscription,
  updateSubscription,
  deleteSubscription,
  findOneSubscription,
  findSubscriptions,
};
