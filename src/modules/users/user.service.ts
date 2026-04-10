import { User } from "../../database/models/user.model.js";

export const getAllUsers = async () => {
  return await User.findAll({
    attributes: { exclude: ["password"] },
  });
};

export const changeRole = async (id: number, role: string) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");

  (user as any).role = role;
  await user.save();

  const plain = user.toJSON() as any;
  delete plain.password;
  return plain;
};
