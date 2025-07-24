import catchAsync from "../../../shared/catch-async";
import responseData from "../../../shared/response";
import { PaymentService } from "./payments.service";

const insertPayment = catchAsync(async (req, res) => {
  const result = await PaymentService.insertPayment(req.body);
  return responseData({ message: "Payment created", result }, res);
});

const updatePayment = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await PaymentService.updatePayment(id, req.body);
  return responseData({ message: "Payment updated", result }, res);
});

const deletePayment = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await PaymentService.deletePayment(id);
  return responseData({ message: "Payment deleted", result }, res);
});

const findOnePayment = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await PaymentService.findOnePayment(id);
  return responseData({ message: "Payment fetched", result }, res);
});

const findPayments = catchAsync(async (_req, res) => {
  const result = await PaymentService.findPayments();
  return responseData({ message: "Payments retrieved", result }, res);
});

export const PaymentController = {
  insertPayment,
  updatePayment,
  deletePayment,
  findOnePayment,
  findPayments,
};
