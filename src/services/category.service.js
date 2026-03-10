import { http } from "./base.service";

const CategoryService = {
  list: () => {
    return http.get("/api/categories/");
  },
  create: (data) => {
    return http.post("/api/categories/", data);
  },
  get: (id) => {
    return http.get(`/api/categories/${id}/`);
  },
  update: (id, data) => {
    return http.put(`/api/categories/${id}/`, data);
  },
  bulk_update: (data) => {
    return http.put(`/api/categories/bulk_update/`, data);
  },
  delete: (id) => {
    return http.delete(`/api/categories/${id}/`);
  },
};

export default CategoryService;
