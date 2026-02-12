export interface User {
    uuid: number;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt?: Date;
    deletedAt?: Date;
  }
  
  export interface Role {
    id: number;
    nama: string;
    createdAt: Date;
    updatedAt?: Date;
    deletedAt?: Date;
  }