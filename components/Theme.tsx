"use client";
import React, { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  Box,
  Button,
  ButtonGroup,
  Modal,
  TextField,
  Typography,
} from "@mui/material";
import { ThemeResType } from "../model/theme";
import { style, buttonTopStyle, buttonIconStyle } from "../css/common";
import RemoveCircleRoundedIcon from "@mui/icons-material/RemoveCircleRounded";
import { close, add } from "@/icon/common";
import api from "@/util/axiosInstance";
export default function IndustryGroup(props: {
  open: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  const { open, setOpenModal } = props;
  const [rows, setRows] = useState<ThemeResType[]>([]);
  const queryClient = useQueryClient();

  const fetchList = async () => {
    const res = await api.post("/api/study/themeList");
    if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
    setRows(res.data.data);
  };

  const createData = async (sc_name: string): Promise<ThemeResType> => {
    const res = await api.post("/api/study/theme", { sc_name });
    queryClient.invalidateQueries({ queryKey: ["category"] });
    return { sc_idx: res.data.sc_idx, sc_name };
  };
  const addRow = async () => {
    await createData("");
    fetchList();
  };

  const updateData = async (
    sc_idx: number,
    sc_name: string
  ): Promise<ThemeResType> => {
    const res = await api.post("/api/study/themeUpdate", {
      sc_idx,
      sc_name,
    });
    queryClient.invalidateQueries({ queryKey: ["category"] });
    return res.data;
  };

  const deleteData = async (sc_idx: number) => {
    await api.post("/api/study/themeDelete", {
      sc_idx,
    });
    queryClient.invalidateQueries({ queryKey: ["category"] });
    fetchList();
  };

  useEffect(() => {
    fetchList();
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={() => setOpenModal(false)}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box sx={{ ...style, width: 500 }}>
        <div style={{ textAlign: "right" }}>
          <ButtonGroup variant="outlined" sx={buttonTopStyle}>
            <Button onClick={addRow}>{add()}</Button>
            <Button onClick={() => setOpenModal(false)}>{close()}</Button>
          </ButtonGroup>
        </div>
        <Typography id="modal-title" variant="h6">
          과목
        </Typography>
        <div style={{ height: 300, overflow: "auto" }}>
          <table style={{ width: "100%" }}>
            <tbody>
              {rows.map((row, _index) => (
                <tr key={row.sc_idx}>
                  <td>
                    <TextField
                      variant="outlined"
                      defaultValue={row.sc_name ?? ""}
                      onChange={(e) => updateData(row.sc_idx, e.target.value)}
                      required
                    />
                  </td>
                  <td align="right">
                    <RemoveCircleRoundedIcon
                      sx={buttonIconStyle}
                      onClick={() => {
                        deleteData(row.sc_idx);
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Box>
    </Modal>
  );
}
