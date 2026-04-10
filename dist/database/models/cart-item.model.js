import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class CartItem extends Model {
    cart_id;
    product_id;
    quantity;
}
CartItem.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    cart_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
    },
}, {
    tableName: "cart_items",
    sequelize,
    timestamps: false,
});
//# sourceMappingURL=cart-item.model.js.map