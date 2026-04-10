import { Response } from "express";
export declare const create: (req: any, res: Response) => Promise<void>;
export declare const myOrders: (req: any, res: Response) => Promise<void>;
export declare const updateStatus: (req: any, res: Response) => Promise<void>;
export declare const getOne: (req: any, res: Response) => Promise<void>;
export declare const cancel: (req: any, res: Response) => Promise<void>;
