export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_BOOKS: () => API_BASE_URL + "/api/books",
  GET_BOOKS_ID: (id) => API_BASE_URL + "/api/books/" + id + "",
  GET_CATEGORIES: () => API_BASE_URL + "/api/categories",
  GET_BOOKS_FEATURED: () => API_BASE_URL + "/api/books/featured",
  GET_BOOKS_RECENT: () => API_BASE_URL + "/api/books/recent"
};
