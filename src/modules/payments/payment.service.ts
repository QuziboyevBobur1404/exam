// Payment stub - Stripe / Payme / Click implementation goes here
export const getPaymentStatus = async (orderId: number) => {
  return { orderId, status: "pending", message: "Payment integration not yet implemented" };
};
