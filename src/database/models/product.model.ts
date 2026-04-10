import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

export class Product extends Model {
  name!: string;
  description!: string;
  price!: number;
  old_price!: number;
  rating!: number;
  review_count!: number;
  is_new!: boolean;
  discount!: number;
  image!: string;
  category_id!: number;
}

Product.init(
  {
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
  },
  {
    tableName: "products",
    sequelize,
    timestamps: true,
  }
);