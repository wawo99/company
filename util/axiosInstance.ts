// src/utils/axiosInstance.ts
import axios from "axios";

const api = axios.create({
  baseURL: "/", // API 기본 URL
  withCredentials: true, // 쿠키 세션 같이 전송
  headers: {
    "Content-Type": "application/json",
  },
});

// 요청 인터셉터 (선택)
api.interceptors.request.use(
  (config) => {
    // 예: 토큰이 sessionStorage 에 있다면 추가
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
