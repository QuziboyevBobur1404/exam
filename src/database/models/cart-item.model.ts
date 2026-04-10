import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

export class CartItem extends Model {
  declare cart_id: number;
  declare product_id: number;
  declare quantity: number;
}

CartItem.init(
  {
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
  },
  {
    tableName: "cart_items",
    sequelize,
    timestamps: false,
  }
);