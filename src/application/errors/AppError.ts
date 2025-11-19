


export  class AppError extends Error {
    public readonly isOperational: boolean; 
    public readonly details?: Record<string, string>; 
    public readonly statusCode: number; 

    constructor(
        message: string,
        statusCode: number,
        isOperational = true,
        details?: Record<string, string>
    ) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.details = details;

        Object.setPrototypeOf(this, new.target.prototype); 
        Error.captureStackTrace(this, this.constructor); 
    }
}
