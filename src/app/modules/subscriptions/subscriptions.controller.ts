import catchAsync from "../../../shared/catch-async";
import responseData from "../../../shared/response";
import { SubscriptionService } from "./subscriptions.service";

const insertSubscription = catchAsync(async (req, res) => {
  const userId = req.user.userId;
  const planId = req.params?.id;
  const result = await SubscriptionService.insertSubscription(userId, planId);
  return responseData({ message: "Subscription created", result }, res);
});

const updateSubscription = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await SubscriptionService.updateSubscription(id, req.body);
  return responseData({ message: "Subscription updated", result }, res);
});

const deleteSubscription = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await SubscriptionService.deleteSubscription(id);
  return responseData({ message: "Subscription deleted", result }, res);
});

const findOneSubscription = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await SubscriptionService.findOneSubscription(id);
  return responseData({ message: "Subscription fetched", result }, res);
});

const findSubscriptions = catchAsync(async (_req, res) => {
  const result = await SubscriptionService.findSubscriptions();
  return responseData({ message: "Subscriptions retrieved", result }, res);
});

export const SubscriptionController = {
  insertSubscription,
  updateSubscription,
  deleteSubscription,
  findOneSubscription,
  findSubscriptions,
};
