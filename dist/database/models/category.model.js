import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class Category extends Model {
    id;
    name;
    icon;
}
Category.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // 🔥 bir xil category bo‘lmaydi
    },
    icon: {
        type: DataTypes.STRING, // svg yoki image path
        allowNull: true,
    },
}, {
    tableName: "categories",
    sequelize,
    timestamps: true,
});
//# sourceMappingURL=category.model.js.map