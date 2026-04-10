import * as PaymentService from "./payment.service.js";
export const getStatus = async (req, res) => {
    try {
        const data = await PaymentService.getPaymentStatus(+req.params.orderId);
        res.json(data);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
//# sourceMappingURL=payment.controller.js.map