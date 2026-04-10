export declare const getPaymentStatus: (orderId: number) => Promise<{
    orderId: number;
    status: string;
    message: string;
}>;
