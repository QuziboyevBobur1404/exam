import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class Order extends Model {
    user_id;
    total_price;
    status;
}
Order.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    total_price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "pending",
    },
}, {
    tableName: "orders",
    sequelize,
    timestamps: true,
});
//# sourceMappingURL=order.model.js.map