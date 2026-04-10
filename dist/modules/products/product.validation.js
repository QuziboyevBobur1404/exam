import { z } from "zod";
export const createProductSchema = z.object({
    name: z.string().min(3),
    price: z.number().positive(),
    image: z.string(),
    category_id: z.number(),
    old_price: z.number().optional(),
    description: z.string().optional(),
});
//# sourceMappingURL=product.validation.js.map