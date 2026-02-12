// ../errors.ts
export class ForbiddenError extends Error {
    status: number;
  
    constructor(message: string) {
      super(message);
      this.status = 403;
      this.name = 'ForbiddenError';
    }
  }

// ../errors.ts
export class UnauthorizedError extends Error {
    status: number;
  
    constructor(message: string) {
      super(message);
      this.status = 401;
      this.name = 'UnauthorizedError';
    }
  }