import * as ProductService from "./product.service.js";
export const getAll = async (req, res) => {
    try {
        const data = await ProductService.getAllProducts(req.query);
        res.json(data);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
export const flashSales = async (_, res) => {
    const data = await ProductService.getFlashSales();
    res.json(data);
};
export const bestSelling = async (_, res) => {
    const data = await ProductService.getBestSelling();
    res.json(data);
};
export const getOne = async (req, res) => {
    const product = await ProductService.getProductById(+req.params.id);
    res.json(product);
};
export const create = async (req, res) => {
    const product = await ProductService.createProduct(req.body);
    res.json(product);
};
export const update = async (req, res) => {
    const product = await ProductService.updateProduct(+req.params.id, req.body);
    res.json(product);
};
export const remove = async (req, res) => {
    await ProductService.deleteProduct(+req.params.id);
    res.json({ message: "Deleted" });
};
//# sourceMappingURL=product.controller.js.map