import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class Product extends Model {
    name;
    description;
    price;
    old_price;
    rating;
    review_count;
    is_new;
    discount;
    image;
    category_id;
}
Product.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.FLOAT, allowNull: false },
    old_price: { type: DataTypes.FLOAT },
    rating: { type: DataTypes.FLOAT, defaultValue: 0 },
    review_count: { type: DataTypes.INTEGER, defaultValue: 0 },
    is_new: { type: DataTypes.BOOLEAN, defaultValue: false },
    discount: { type: DataTypes.INTEGER },
    image: { type: DataTypes.STRING, allowNull: false },
    category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: "products",
    sequelize,
    timestamps: true,
});
//# sourceMappingURL=product.model.js.map