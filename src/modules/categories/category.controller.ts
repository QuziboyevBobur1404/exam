import { Request, Response } from "express";
import * as CategoryService from "./category.service.js";

export const getAll = async (_: Request, res: Response) => {
  const categories = await CategoryService.getAllCategories();
  res.json(categories);
};

export const create = async (req: Request, res: Response) => {
  const category = await CategoryService.createCategory(req.body);
  res.json(category);
};

export const update = async (req: Request, res: Response) => {
  const category = await CategoryService.updateCategory(
    +req.params.id,
    req.body
  );
  res.json(category);
};

export const remove = async (req: Request, res: Response) => {
  await CategoryService.deleteCategory(+req.params.id);
  res.json({ message: "Deleted" });
};