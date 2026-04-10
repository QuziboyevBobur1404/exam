import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class OrderItem extends Model {
    order_id;
    product_id;
    quantity;
    price;
}
OrderItem.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
    },
    price: {
        type: DataTypes.FLOAT,
    },
}, {
    tableName: "order_items",
    sequelize,
    timestamps: false,
});
//# sourceMappingURL=order-item.model.js.map