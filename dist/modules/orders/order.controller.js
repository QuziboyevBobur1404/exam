import * as OrderService from "./order.service.js";
export const create = async (req, res) => {
    const order = await OrderService.createOrder(req.user.id);
    res.json(order);
};
export const myOrders = async (req, res) => {
    const orders = await OrderService.getMyOrders(req.user.id);
    res.json(orders);
};
export const updateStatus = async (req, res) => {
    const order = await OrderService.updateOrderStatus(+req.params.id, req.body.status);
    res.json(order);
};
export const getOne = async (req, res) => {
    const order = await OrderService.getOrderById(+req.params.id, req.user.id);
    res.json(order);
};
export const cancel = async (req, res) => {
    const order = await OrderService.cancelOrder(+req.params.id, req.user.id);
    res.json(order);
};
//# sourceMappingURL=order.controller.js.map