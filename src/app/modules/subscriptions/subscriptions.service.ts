import httpStatus from "http-status";
import prismaClient from "../../../shared/prisma-client";
import { PaymentStatus, Subscription } from "@prisma/client";
import ApiError from "../../../utils/api-error";

const insertSubscription = async (
  payload: Subscription & {
    initialPayment: { amount: number; currency: string; status: PaymentStatus };
  }
): Promise<Subscription> => {
  const { initialPayment, ...subscriptionData } = payload;

  const result = await prismaClient.$transaction(async (tx) => {
    const createdSubscription = await tx.subscription.create({
      data: subscriptionData,
    });

    await tx.payment.create({
      data: {
        subscriptionId: createdSubscription.id,
        amountCents: initialPayment.amount,
        currency: initialPayment.currency,
        status: initialPayment.status,
        userId: createdSubscription.userId,
        paymentGatewayId: "dummy id", //TODO: Implement payment gateway logic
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
