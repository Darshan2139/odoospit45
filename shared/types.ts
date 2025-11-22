export interface User {
  _id?: string;
  loginId: string;
  email: string;
  password?: string;
  role: "warehouse-staff" | "inventory-manager";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Warehouse {
  _id?: string;
  name: string;
  shortCode: string;
  address: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Location {
  _id?: string;
  name: string;
  shortCode: string;
  warehouseId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Product {
  _id?: string;
  name: string;
  sku: string;
  unitCost: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Stock {
  _id?: string;
  productId: string;
  warehouseId: string;
  locationId: string;
  onHand: number;
  freeToUse: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OperationItem {
  _id?: string;
  productId: string;
  quantity: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Operation {
  _id?: string;
  reference: string;
  type: "IN" | "OUT" | "ADJUSTMENT" | "TRANSFER";
  fromWarehouse?: string;
  fromLocation?: string;
  toWarehouse?: string;
  toLocation?: string;
  contact: string;
  scheduleDate: Date;
  responsible: string;
  status: "Draft" | "Ready" | "Waiting" | "Done";
  items: OperationItem[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MovementLog {
  _id?: string;
  operationId: string;
  reference: string;
  date: Date;
  contact: string;
  fromLocation: string;
  toLocation: string;
  productId: string;
  quantity: number;
  type: "IN" | "OUT";
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, "password">;
}
