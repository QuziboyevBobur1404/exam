import { User } from "../../database/models/user.model.js";
export const getAllUsers = async () => {
    return await User.findAll({
        attributes: { exclude: ["password"] },
    });
};
export const changeRole = async (id, role) => {
    const user = await User.findByPk(id);
    if (!user)
        throw new Error("User not found");
    user.role = role;
    await user.save();
    const plain = user.toJSON();
    delete plain.password;
    return plain;
};
//# sourceMappingURL=user.service.js.map