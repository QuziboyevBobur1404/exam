import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
export class User extends Model {
    id;
    name;
    email;
    password;
    role;
}
User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM("user", "admin"),
        defaultValue: "user",
    },
}, {
    tableName: "users",
    sequelize,
    timestamps: true,
});
//# sourceMappingURL=user.model.js.map