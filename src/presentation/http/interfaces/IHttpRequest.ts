export interface IHttpRequest<B = any, H = any, P = any, Q = any, F = any, C = any> {
    user?: any;
    sessionId?: string;
    cookies?: C;
    body?: B;
    headers?: H;
    params?: P;
    query?: Q;  
}