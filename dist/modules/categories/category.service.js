import { Category } from "../../database/models/category.model.js";
// 📄 get all
export const getAllCategories = async () => {
    return await Category.findAll({
        order: [["createdAt", "DESC"]],
    });
};
// ➕ create
export const createCategory = async (data) => {
    return await Category.create(data);
};
// ✏️ update
export const updateCategory = async (id, data) => {
    const category = await Category.findByPk(id);
    if (!category)
        throw new Error("Category not found");
    await category.update(data);
    return category;
};
// ❌ delete
export const deleteCategory = async (id) => {
    const category = await Category.findByPk(id);
    if (!category)
        throw new Error("Category not found");
    await category.destroy();
};
//# sourceMappingURL=category.service.js.map