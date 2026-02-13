export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type ViewState =
  | "/"
  | "/catalog"
  | "/about"
  | "/contact"
  | "/login"
  | "/admin";

export type Language = "ar";

export type Theme = "light" | "dark";

export interface User {
  name: string;
  email: string;
  isAdmin: boolean;
  token?: string;
}

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Order {
  _id: string;
  customer: string;
  date: string;
  total: number;
  status: OrderStatus;
  itemsCount: number;
}
