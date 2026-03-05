// ❌ WRONG
//export const BASE_URL = "http://localhost:8080/api/v1.0";

// ✅ CORRECT
export const BASE_URL = "http://localhost:8095";

const CLOUDINARY_CLOUD_NAME = "dhadf5h7j";

export const API_ENDPOINTS = {
  LOGIN: "/login",
  REGISTER: "/register",
  GET_USER_INFO: "/profile", // Check if this exists
  GET_ALL_CATEGORIES: "/categories/get",
  ADD_CATEGORY: "/categories/save",
  UPDATE_CATEGORY: (categoryId) => `/categories/${categoryId}`,
  GET_ALL_INCOMES: "/incomes", // Check if exists
  CATEGORY_BY_TYPE: (type) => `/categories/${type}`,
  ADD_INCOME: "/incomes", // Check if exists
  DELETE_INCOME: (incomeId) => `/incomes/${incomeId}`,
  INCOME_EXCEL_DOWNLOAD: "/excel/download/income",
  EMAIL_INCOME: "/email/income-excel", // Check if exists
  GET_ALL_EXPENSE: "/expenses", // Check if exists
  ADD_EXPENSE: "/expenses", // Check if exists
  DELETE_EXPENSE: (expenseId) => `/expenses/${expenseId}`,
  EXPENSE_EXCEL_DOWNLOAD: "/excel/download/expense",
  EMAIL_EXPENSE: "/email/expense-excel", // Check if exists
  APPLY_FILTERS: "/filter", // Check if exists
  DASHBOARD_DATA: "/dashboard", // Check if exists
  UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
};
