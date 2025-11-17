"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useAxiosInterceptor } from "@/hook/useAxiosInterceptor";
import "./globals.css";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    // background: {
    //   default: "#000000ff", // 전체 배경색
    //   paper: "#0a0a0aff", // Card, Paper 등 내부 요소 배경색
    // },
    text: {
      primary: "#f6f6f6ff", // 기존 #fff 대신 연한 회색
      secondary: "#555555ff", // 필요시 보조 텍스트 색상
    },
  },
});
export default function RootLayout({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  useAxiosInterceptor();
  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <ThemeProvider theme={darkTheme}>
              <CssBaseline />
              {children}
            </ThemeProvider>
          </AuthProvider>
          {/* <ReactQueryDevtools initialIsOpen={true} /> */}
        </QueryClientProvider>
      </body>
    </html>
  );
}
