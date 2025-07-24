import httpStatus from "http-status";
import prismaClient from "../../../shared/prisma-client";
import { Subscription } from "@prisma/client";
import ApiError from "../../../utils/api-error";

const insertSubscription = async (
  payload: Subscription
): Promise<Subscription> => {
  const created = await prismaClient.subscription.create({ data: payload });
  return created;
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
