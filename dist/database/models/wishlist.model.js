import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class Wishlist extends Model {
}
Wishlist.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: "wishlists", sequelize, timestamps: true });
//# sourceMappingURL=wishlist.model.js.map