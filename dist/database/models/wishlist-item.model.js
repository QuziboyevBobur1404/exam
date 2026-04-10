import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class WishlistItem extends Model {
    wishlist_id;
    product_id;
}
WishlistItem.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    wishlist_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: "wishlist_items",
    sequelize,
    timestamps: false,
});
//# sourceMappingURL=wishlist-item.model.js.map