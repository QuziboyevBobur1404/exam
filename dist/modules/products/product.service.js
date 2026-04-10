import { Op } from "sequelize";
import { Product } from "../../database/models/product.model.js";
export const getAllProducts = async (query) => {
    const { search, categoryId, minPrice, maxPrice, sort, page = 1, limit = 10, } = query;
    const where = {};
    // 🔍 search
    if (search) {
        where.name = { [Op.iLike]: `%${search}%` };
    }
    // 📂 category
    if (categoryId) {
        where.category_id = categoryId;
    }
    // 💰 price filter
    if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice)
            where.price[Op.gte] = minPrice;
        if (maxPrice)
            where.price[Op.lte] = maxPrice;
    }
    // 🔃 sorting
    let order = [["createdAt", "DESC"]];
    if (sort === "price_asc")
        order = [["price", "ASC"]];
    if (sort === "price_desc")
        order = [["price", "DESC"]];
    if (sort === "popular")
        order = [["review_count", "DESC"]];
    const offset = (page - 1) * limit;
    const products = await Product.findAndCountAll({
        where,
        order,
        limit: Number(limit),
        offset,
    });
    return products;
};
// 🔥 flash sale
export const getFlashSales = async () => {
    return await Product.findAll({
        where: {
            discount: { [Op.gt]: 0 },
        },
        limit: 10,
    });
};
// ⭐ best selling
export const getBestSelling = async () => {
    return await Product.findAll({
        order: [["review_count", "DESC"]],
        limit: 10,
    });
};
// 📦 single product
export const getProductById = async (id) => {
    return await Product.findByPk(id);
};
// ➕ create
export const createProduct = async (data) => {
    return await Product.create(data);
};
// ✏️ update
export const updateProduct = async (id, data) => {
    const product = await Product.findByPk(id);
    if (!product)
        throw new Error("Product not found");
    await product.update(data);
    return product;
};
// ❌ delete
export const deleteProduct = async (id) => {
    const product = await Product.findByPk(id);
    if (!product)
        throw new Error("Product not found");
    await product.destroy();
};
//# sourceMappingURL=product.service.js.map