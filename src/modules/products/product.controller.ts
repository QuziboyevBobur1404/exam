import { Request, Response } from "express";
import * as ProductService from "./product.service.js";

export const getAll = async (req: Request, res: Response) => {
  try {
    const data = await ProductService.getAllProducts(req.query);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const flashSales = async (_: Request, res: Response) => {
  const data = await ProductService.getFlashSales();
  res.json(data);
};

export const bestSelling = async (_: Request, res: Response) => {
  const data = await ProductService.getBestSelling();
  res.json(data);
};

export const getOne = async (req: Request, res: Response) => {
  const product = await ProductService.getProductById(+req.params.id);
  res.json(product);
};

export const create = async (req: Request, res: Response) => {
  const product = await ProductService.createProduct(req.body);
  res.json(product);
};

export const update = async (req: Request, res: Response) => {
  const product = await ProductService.updateProduct(
    +req.params.id,
    req.body
  );
  res.json(product);
};

export const remove = async (req: Request, res: Response) => {
  await ProductService.deleteProduct(+req.params.id);
  res.json({ message: "Deleted" });
};