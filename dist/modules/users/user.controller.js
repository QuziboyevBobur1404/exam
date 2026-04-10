import * as UserService from "./user.service.js";
export const getUsers = async (_, res) => {
    try {
        const users = await UserService.getAllUsers();
        res.json(users);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
export const updateRole = async (req, res) => {
    try {
        const user = await UserService.changeRole(+req.params.id, req.body.role);
        res.json(user);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
//# sourceMappingURL=user.controller.js.map