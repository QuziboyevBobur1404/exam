import * as AuthService from "./auth.service.js";
export const register = async (req, res) => {
    try {
        const user = await AuthService.register(req.body);
        res.status(201).json(user);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
export const login = async (req, res) => {
    try {
        const data = await AuthService.login(req.body);
        res.json(data);
    }
    catch (err) {
        res.status(401).json({ message: err.message });
    }
};
//# sourceMappingURL=auth.controller.js.map