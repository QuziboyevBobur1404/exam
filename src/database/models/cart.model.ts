import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

export class Cart extends Model {
  declare id: number;
  declare user_id: number;
}

Cart.init(
  {
    id:      { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: "carts", sequelize, timestamps: true }
);
