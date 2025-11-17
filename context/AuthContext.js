import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 로그인한 사용자 정보
  const [loading, setLoading] = useState(true); // 세션 확인 중
  const router = useRouter();

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await axios.get("/api/session/check", {
          withCredentials: true,
        });
        if (res.data.loggedIn) {
        } else {
          router.push("/auth/login");
        }
      } catch (err) {
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };
    checkLogin();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// 사용 훅
export const useAuth = () => useContext(AuthContext);
