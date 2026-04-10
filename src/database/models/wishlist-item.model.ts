import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

export class WishlistItem extends Model {
  declare wishlist_id: number;
  declare product_id: number;
}

WishlistItem.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    wishlist_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "wishlist_items",
    sequelize,
    timestamps: false,
  }
);