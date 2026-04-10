import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

export class Wishlist extends Model {
  declare id: number;
  declare user_id: number;
}

Wishlist.init(
  {
    id:      { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: "wishlists", sequelize, timestamps: true }
);
