import * as CategoryService from "./category.service.js";
export const getAll = async (_, res) => {
    const categories = await CategoryService.getAllCategories();
    res.json(categories);
};
export const create = async (req, res) => {
    const category = await CategoryService.createCategory(req.body);
    res.json(category);
};
export const update = async (req, res) => {
    const category = await CategoryService.updateCategory(+req.params.id, req.body);
    res.json(category);
};
export const remove = async (req, res) => {
    await CategoryService.deleteCategory(+req.params.id);
    res.json({ message: "Deleted" });
};
//# sourceMappingURL=category.controller.js.map