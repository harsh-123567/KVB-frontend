export interface User {
  _id: string;
  fullName: string;
  email: string;
  profilePic?: string;
}

export interface Customer extends User {
  phone: string;
  address: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Worker extends User {
  specialization: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Admin extends User {
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price?: number;
  category?: string;
  stock?: number;
  images?: string[];
  specifications?: Record<string, string>;
  image?: string; // For public view
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "completed" | "cancelled";
  dueDate: string;
  assignedTo: Worker[];
  assignedBy: Admin;
  customer: Customer;
  product?: Product;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  user: string;
  userType: "Admin" | "Worker";
  comment: string;
  timestamp: string;
}

export interface AuthContextType {
  user: Customer | Worker | Admin | null;
  userType: "customer" | "worker" | "admin" | null;
  login: (
    email: string,
    password: string,
    type: "customer" | "worker" | "admin"
  ) => Promise<void>;
  signup: (data: any, type: "customer" | "worker" | "admin") => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface CustomerSignupFormData {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  address: string;
}

export interface WorkerSignupFormData {
  fullName: string;
  email: string;
  password: string;
  specialization: string;
}

export interface AdminSignupFormData {
  fullName: string;
  email: string;
  password: string;
}

export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
  specifications: Record<string, string>;
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  dueDate: string;
  assignedTo: string[];
  customer: string;
  product?: string;
}
