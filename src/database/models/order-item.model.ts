import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

export class OrderItem extends Model {
  declare order_id: number;
   declare product_id: number;
  declare quantity: number;
  declare price: number;
}

OrderItem.init(
  {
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
  },
  {
    tableName: "order_items",
    sequelize,
    timestamps: false,
  }
);