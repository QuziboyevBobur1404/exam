export declare const register: (data: any) => Promise<any>;
export declare const login: (data: any) => Promise<{
    user: any;
    token: string;
}>;
