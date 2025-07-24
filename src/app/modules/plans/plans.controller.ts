import catchAsync from "../../../shared/catch-async";
import pick from "../../../shared/pick";
import responseData from "../../../shared/response";
import { PlanService } from "./plans.service";

const insertPlan = catchAsync(async (req, res) => {
  const plan = req.body;
  const result = await PlanService.insertPlan(plan);
  return responseData({ message: "Plan created successfully", result }, res);
});

const updatePlan = catchAsync(async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const result = await PlanService.updatePlan(id, data);
  return responseData({ message: "Plan updated successfully", result }, res);
});

const deletePlan = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await PlanService.deletePlan(id);
  return responseData({ message: "Plan deleted successfully", result }, res);
});

const findOnePlan = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await PlanService.findOnePlan(id);
  return responseData({ message: "Plan fetched successfully", result }, res);
});

const findPlans = catchAsync(async (req, res) => {
  const query = req.query;
  const paginationOptions = pick(query, [
    "page",
    "size",
    "sortBy",
    "sortOrder",
  ]);
  const filterOptions = pick(query, [
    "search",
    "minPrice",
    "maxPrice",
    "interval",
  ]);
  const result = await PlanService.findPlans(filterOptions, paginationOptions);
  return responseData(
    {
      message: "Plans retrieved successfully",
      result: { result: result.data, meta: result.meta },
    },
    res
  );
});

export const PlanController = {
  insertPlan,
  updatePlan,
  deletePlan,
  findOnePlan,
  findPlans,
};
