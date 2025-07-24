import httpStatus from "http-status";
import prismaClient from "../../../shared/prisma-client";
import ApiError from "../../../utils/api-error";
import { Payment } from "@prisma/client";

const insertPayment = async (payload: Payment): Promise<Payment> => {
  const created = await prismaClient.payment.create({ data: payload });
  return created;
};

const updatePayment = async (
  id: string,
  payload: Partial<Payment>
): Promise<Payment> => {
  const exist = await prismaClient.payment.findUnique({ where: { id } });
  if (!exist) throw new ApiError(httpStatus.NOT_FOUND, "Payment not found");

  const updated = await prismaClient.payment.update({
    where: { id },
    data: payload,
  });
  return updated;
};

const deletePayment = async (id: string): Promise<Payment> => {
  const exist = await prismaClient.payment.findUnique({ where: { id } });
  if (!exist) throw new ApiError(httpStatus.NOT_FOUND, "Payment not found");

  const deleted = await prismaClient.payment.delete({ where: { id } });
  return deleted;
};

const findOnePayment = async (id: string): Promise<Payment> => {
  const data = await prismaClient.payment.findUnique({
    where: { id },
    include: { subscription: true },
  });

  if (!data) throw new ApiError(httpStatus.NOT_FOUND, "Payment not found");
  return data;
};

const findPayments = async (): Promise<Payment[]> => {
  return prismaClient.payment.findMany({
    include: { subscription: true },
  });
};

export const PaymentService = {
  insertPayment,
  updatePayment,
  deletePayment,
  findOnePayment,
  findPayments,
};
