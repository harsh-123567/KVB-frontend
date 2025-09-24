import axios from "axios";

const API_BASE_URL = "http://localhost:5001/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for auth
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  // Customer auth
  customerSignup: (data: any) => api.post("/customer-auth/signup", data),
  customerLogin: (data: any) => api.post("/customer-auth/login", data),
  customerLogout: () => api.post("/customer-auth/logout"),

  // Worker auth
  workerSignup: (data: any) => api.post("/worker-auth/signup", data),
  workerLogin: (data: any) => api.post("/worker-auth/login", data),
  workerLogout: () => api.post("/worker-auth/logout"),

  // Admin auth
  adminSignup: (data: any) => api.post("/admin-auth/signup", data),
  adminLogin: (data: any) => api.post("/admin-auth/login", data),
  adminLogout: () => api.post("/admin-auth/logout"),
};

// Products API
export const productsAPI = {
  getPublicProducts: () => api.get("/products/public"),
  getPublicProductById: (id: string) => api.get(`/products/public/${id}`),
  getCustomerProducts: () => api.get("/products/customer"),
  getCustomerProductById: (id: string) => api.get(`/products/customer/${id}`),
};

// Admin API
export const adminAPI = {
  // Customers
  getAllCustomers: () => api.get("/admin/customers"),

  // Workers
  getAllWorkers: () => api.get("/admin/workers"),

  // Products
  getAllProducts: () => api.get("/admin/products"),
  createProduct: (data: any) => api.post("/admin/products", data),
  updateProduct: (id: string, data: any) =>
    api.put(`/admin/products/${id}`, data),
  deleteProduct: (id: string) => api.delete(`/admin/products/${id}`),

  // Tasks
  getAllTasks: () => api.get("/admin/tasks"),
  createTask: (data: any) => api.post("/admin/tasks", data),
  updateTask: (id: string, data: any) => api.put(`/admin/tasks/${id}`, data),
  deleteTask: (id: string) => api.delete(`/admin/tasks/${id}`),
};

// Worker/Tasks API
export const tasksAPI = {
  getWorkerTasks: () => api.get("/tasks/worker"),
  markTaskComplete: (taskId: string) =>
    api.put(`/tasks/worker/complete/${taskId}`),
  updateTaskStatus: (taskId: string, data: any) =>
    api.put(`/tasks/worker/update-status/${taskId}`, data),
};

export default api;
