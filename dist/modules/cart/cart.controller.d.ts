import { Request, Response } from "express";
export declare const getCart: (req: any, res: Response) => Promise<void>;
export declare const addItem: (req: any, res: Response) => Promise<void>;
export declare const updateItem: (req: Request, res: Response) => Promise<void>;
export declare const removeItem: (req: Request, res: Response) => Promise<void>;
export declare const clear: (req: any, res: Response) => Promise<void>;
