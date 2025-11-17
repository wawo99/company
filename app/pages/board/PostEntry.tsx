"use client";

import { formatDateToYYYYMMDD, getNextBusinessDay } from "@/util/common";
import { TodoParam, resType } from "@/model/category";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import React from "react";
import Confirm from "@/components/common/Confirm";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";

import {
  ButtonGroup,
  Modal,
  TextareaAutosize,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  buttonTopStyle,
  style,
  buttonDownStyle,
  toggleStyle,
} from "@/css/common";
import { close } from "@/icon/common";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import ArrowCircleDownIcon from "@mui/icons-material/ArrowCircleDown";
import api from "@/util/axiosInstance";
import { BoardRow, useAddBoard } from "@/model/board";

export default function PostEntry(props: {
  open: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  const { open: openModal, setOpenModal } = props;
  const createData = async (
    formData: Partial<BoardRow> | undefined
  ): Promise<resType> => {
    const res = await api.post("/api/company/write", formData);
    return res.data;
  };
  const {
    mutate: addBoard,
    isPending,
    isError,
    error,
    isSuccess,
  } = useAddBoard();
  const [pr, setPr] = useState<Partial<BoardRow>>({});
  const [ms, setMs] = useState<string>();
  const [isSus, setIsSus] = useState<boolean>(false);

  const [open, setOpen] = useState<boolean>(false);

  const today = getNextBusinessDay();
  const [alignment, setAlignment] = React.useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addBoard(pr as BoardRow);
  };

  useEffect(() => {
    if (isSuccess) {
      alert("등록완료!");
    }
  }, [isSuccess]);

  return (
    <Modal
      open={openModal}
      onClose={() => setOpenModal(false)}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div>
        <Box
          sx={{ ...style, "& > :not(style)": { m: 1 } }}
          component="form"
          onSubmit={handleSubmit}
          noValidate
          autoComplete="off"
        >
          <div style={{ textAlign: "right" }}>
            <ButtonGroup variant="outlined" sx={buttonTopStyle}>
              <Button onClick={() => setOpenModal(false)}>{close()}</Button>
            </ButtonGroup>
          </div>
          <Typography id="modal-title" variant="h6">
            글등록
          </Typography>
          <div>
            <TextField
              id="base_value"
              label="제목"
              variant="outlined"
              value={pr?.b_subject ?? ""}
              onChange={(e) => setPr({ ...pr, b_subject: e.target.value })}
              name="base_value"
              required
              fullWidth
            />
          </div>
          <div>
            <TextareaAutosize
              style={{
                backgroundColor: "black",
                color: "white",
                width: "100%",
              }}
              placeholder="내용"
              value={pr?.b_content}
              minRows={2}
              onChange={(e) => setPr({ ...pr, b_content: e.target.value })}
            />
          </div>
          <Button
            variant="contained"
            loading={isPending}
            loadingPosition="start"
            type="submit"
          >
            {isPending ? "등록 중..." : "등록"}
          </Button>
        </Box>

        <Confirm
          msg={
            isError
              ? (error as Error).message ?? ""
              : !isSus
              ? ms ?? ""
              : "등록완료"
          }
          isOpen={open}
          onClose={() => {
            setOpen(false);
          }}
        />
      </div>
    </Modal>
  );
}
