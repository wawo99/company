// hooks/useAxiosInterceptor.ts
"use client";
import { useEffect } from "react";
import api from "@/util/axiosInstance";
import { usePathname } from "next/navigation";

export function useAxiosInterceptor() {
  const pathname = usePathname();

  useEffect(() => {
    async function storageUser() {
      const user = sessionStorage.getItem("user");
      console.log("TEST interceptor", user);
      if (!user) {
        const res = await api.post(
          "/api/auth/logout",
          {},
          { withCredentials: true } // 세션 쿠키 주고받기 필수
        );
        window.location.href = "/auth/login"; // 조용히 리다이렉트
      }
    }
    // [TODO] 서비스 한다면 아래 체크 로직을 태워야 할듯 화면이 닫히면 로그아웃 되는거지..
    pathname !== "/auth/login" && storageUser();

    // 응답 인터셉터
    const resInterceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (
          error.response &&
          (error.response.status === 401 || error.response.status === 419)
        ) {
          // 세션 만료 → 자동 로그아웃
          const res = await api.post(
            "/api/auth/logout",
            {},
            { withCredentials: true } // 세션 쿠키 주고받기 필수
          );
          sessionStorage.clear();
          window.location.href = "/auth/login"; // 조용히 리다이렉트
        }
        return Promise.reject(error);
      }
    );

    // 컴포넌트 unmount 시 해제
    return () => {
      api.interceptors.response.eject(resInterceptor);
    };
  }, []);
}
