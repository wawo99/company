"use client";
import React, { useState, useRef } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { TextField, Box } from "@mui/material";
import Stack from "@mui/material/Stack";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const login = async () => {
    try {
      const res = await axios.post(
        "/api/auth/login",
        { username, password },
        { withCredentials: true } // 세션 쿠키 주고받기 필수
      );

      if (res.data.status === "error") {
        alert("로그인 실패!");
        return;
      }

      sessionStorage.setItem("user", JSON.stringify(res.data.data));

      router.push("/");
    } catch (err) {
      alert("Login failed");
    }
  };

  interface KeyDownEvent {
    key: string;
    preventDefault: () => void;
  }

  const handleKeyDown = (e: KeyDownEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      inputRef?.current?.focus();
      username && password && login();
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: 1, width: 300 }}
      >
        <TextField
          id="my-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e)}
          placeholder="아이디 입력 후 엔터"
          variant="outlined"
        />
        <TextField
          id="my-input"
          value={password}
          inputRef={inputRef}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e)}
          placeholder="패스워드 입력 후 엔터"
          variant="outlined"
        />
      </Box>
      <Stack direction="row" spacing={2}>
        {/* <Button variant="outlined" startIcon={<LoginIcon />} onClick={login}>
          로그인
        </Button> */}
      </Stack>
    </div>
  );
}

export default Login;
