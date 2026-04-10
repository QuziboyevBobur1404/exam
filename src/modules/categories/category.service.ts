import { Category } from "../../database/models/category.model.js";

// 📄 get all
export const getAllCategories = async () => {
  return await Category.findAll({
    order: [["createdAt", "DESC"]],
  });
};

// ➕ create
export const createCategory = async (data: any) => {
  return await Category.create(data);
};

// ✏️ update
export const updateCategory = async (id: number, data: any) => {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");

  await category.update(data);
  return category;
};

// ❌ delete
export const deleteCategory = async (id: number) => {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");

  await category.destroy();
};