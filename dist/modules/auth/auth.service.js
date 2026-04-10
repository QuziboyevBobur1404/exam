import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../../database/models/user.model.js";
export const register = async (data) => {
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing)
        throw new Error("Email already registered");
    const hash = await bcrypt.hash(data.password, 10);
    const user = await User.create({
        name: data.name,
        email: data.email,
        password: hash,
    });
    // password ni response dan olib tashlaymiz
    const plain = user.toJSON();
    delete plain.password;
    return plain;
};
export const login = async (data) => {
    const user = await User.findOne({ where: { email: data.email } });
    if (!user)
        throw new Error("User not found");
    const match = await bcrypt.compare(data.password, user.password);
    if (!match)
        throw new Error("Invalid password");
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    const plain = user.toJSON();
    delete plain.password;
    return { user: plain, token };
};
//# sourceMappingURL=auth.service.js.map