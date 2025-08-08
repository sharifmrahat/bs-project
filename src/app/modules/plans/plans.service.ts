import httpStatus from "http-status";
import prismaClient from "../../../shared/prisma-client";
import { Plan, Prisma } from "@prisma/client";
import ApiError from "../../../utils/api-error";
import { IFilterOption } from "./plans.interface";
import paginationHelpers, {
  IPaginationOption,
} from "../../../interfaces/pagination";

const insertPlan = async (payload: Plan): Promise<Plan> => {
  return await prismaClient.plan.create({ data: payload });
};

const updatePlan = async (id: string, payload: Plan): Promise<Plan> => {
  const planExist = await prismaClient.plan.findUnique({ where: { id } });
  if (!planExist) throw new ApiError(httpStatus.NOT_FOUND, "Plan not found");

  return await prismaClient.plan.update({ where: { id }, data: payload });
};

const deletePlan = async (id: string): Promise<Plan> => {
  const planExist = await prismaClient.plan.findUnique({ where: { id } });
  if (!planExist) throw new ApiError(httpStatus.NOT_FOUND, "Plan not found");

  return await prismaClient.plan.delete({ where: { id } });
};

const findOnePlan = async (id: string): Promise<Plan> => {
  const plan = await prismaClient.plan.findUnique({ where: { id } });
  if (!plan) throw new ApiError(httpStatus.NOT_FOUND, "Plan not found");
  return plan;
};

const findPlans = async (
  filterOptions: IFilterOption,
  paginationOptions: IPaginationOption
) => {
  const { limit, page, skip, sortBy, sortOrder } =
    paginationHelpers(paginationOptions);

  const andCondition = [];

  const { search, ...options } = filterOptions;
  if (Object.keys(options).length) {
    andCondition.push({
      AND: Object.entries(options).map(([field, value]) => {
        if (field === "minPrice") {
          return {
            price: {
              gte: Number(value),
            },
          };
        }

        if (field === "maxPrice") {
          return {
            price: {
              lte: Number(value),
            },
          };
        }

        return {
          [field]: value,
        };
      }),
    });
  }

  if (search)
    andCondition.push({
      OR: ["title", "subtitle", "description"].map((field) => ({
        [field]: {
          contains: search,
          mode: "insensitive",
        },
      })),
    });

  const whereCondition: Prisma.PlanWhereInput =
    andCondition.length > 0 ? { AND: andCondition } : {};

  const plans = await prismaClient.plan.findMany({
    where: whereCondition,
    skip,
    take: limit,
    orderBy:
      sortBy && sortOrder
        ? { [sortBy]: sortOrder }
        : {
            createdAt: "desc",
          },
  });

  const count = await prismaClient.plan.count({
    where: whereCondition,
  });

  return {
    meta: {
      page,
      size: limit,
      total: count,
      totalPage: !isNaN(count / limit) ? Math.ceil(count / limit) : 0,
    },
    data: plans,
  };
};

export const PlanService = {
  insertPlan,
  updatePlan,
  deletePlan,
  findOnePlan,
  findPlans,
};
