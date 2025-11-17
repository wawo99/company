"use client";

import Button from "@mui/material/Button";
import boardList, { BoardRow, useDeleteBoard } from "@/model/board";
import Paper from "@mui/material/Paper";
import {
  DataGrid,
  GridCellParams,
  GridColDef,
  GridRowSelectionModel,
} from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { ThemeResType } from "@/model/theme";
// import Theme from "./Theme";
// import QuestionList from "./QuestionList";
// import BubbleChartIcon from "@mui/icons-material/BubbleChart";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { buttonTopStyle } from "@/css/common";
import { ButtonGroup, Tooltip, tooltipClasses } from "@mui/material";
import React from "react";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import axios from "axios";
import { useRouter } from "next/navigation";
import LogoutIcon from "@mui/icons-material/Logout";
import PostEntry from "./PostEntry";

const tooltipStyle = (params: GridCellParams) => {
  // 편집 모드일 때는 Tooltip 제거
  const isEditing = params.cellMode === "edit";
  return isEditing ? (
    <span>{String(params.value)}</span>
  ) : (
    <Tooltip title={String(params.value) || ""} arrow>
      <span
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxWidth: "100%",
        }}
      >
        {String(params.value)}
      </span>
    </Tooltip>
  );
};

const paginationModel = { page: 0, pageSize: 100 };

export default function BoardList() {
  const [selectedIds, setSelectedIds] = useState<GridRowSelectionModel>();
  const [companyName, setCompanyName] = useState<string>("");
  const [themes, setThemes] = useState<ThemeResType[]>([]);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [isTest, setIsTest] = useState<boolean>(false);
  const [isEng, setIsEng] = useState<boolean>(false);
  const [openQuestionList, setOpenQuestionList] = useState<boolean>(false);
  const [stIdx, setStIdx] = useState<string>("");

  const { isLoading, error, data, refetch, isSuccess } = boardList("Notice");
  //   const { mutate: addTodo } = useAddTodo();
  //   const { mutate: updateTodo } = useUpdateTodo();
  const { mutate: deleteBoard } = useDeleteBoard();
  //   const { data: categoryData } = useCategory();

  const [rows, setRows] = useState<BoardRow[]>([]);

  const { name } =
    typeof window !== "undefined" && sessionStorage.getItem("user")
      ? JSON.parse(sessionStorage.getItem("user") || "")
      : "";

  const router = useRouter();

  //   const updateRows = (row: BoardRow, updated: BoardRow) => {
  //     setRows((prev) => prev.map((r) => (r.st_idx === row.st_idx ? updated : r)));
  //   };
  const columns: GridColDef[] = [
    {
      field: "b_subject",
      headerName: "제목",
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: tooltipStyle,
    },
    {
      field: "b_writer",
      headerName: "작성자",
      headerAlign: "center",
      width: 200,
      renderCell: tooltipStyle,
    },
    {
      field: "b_reg_date",
      headerAlign: "center",
      align: "center",
      headerName: "등록일",
      width: 180,
      renderCell: (params) => {
        return params.value
          ? params.value.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1.$2.$3")
          : "";
      },
    },
  ];

  const handleDelete = async () => {
    let ids = [...(selectedIds?.ids ?? [])];

    if (ids.length === 0) return;

    try {
      deleteBoard(ids.map(String));
    } catch (error) {
      console.error("삭제 에러:", error);
      alert("삭제 중 오류 발생");
    }
  };

  useEffect(() => {
    if (!isSuccess) return;
    setRows(data.data);
  }, [data, isSuccess]);

  //   if (isLoading) return <p>로딩 중...</p>;
  //   if (error) return <p>에러 발생!</p>;

  return (
    <Paper
      sx={{
        height: "calc(100vh - 40px)",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex" }}>
        <div
          style={{
            flexGrow: 1,
            marginRight: "10px",
            fontSize: "95px",
            color: "black",
            fontWeight: "bold",
            letterSpacing: "-10px",
            lineHeight: 1,
          }}
        >
          Notice
        </div>

        <div
          style={{
            flexGrow: 4,
            textAlign: "right",
            margin: "10px 10px 0  10px",
          }}
        >
          <div style={{ marginBottom: "10px" }}></div>
          <div
            style={{
              display: "block",
              textAlign: "right",
              marginRight: "10px",
              marginBottom: "10px",
            }}
          >
            <ButtonGroup variant="outlined" sx={buttonTopStyle}>
              <Button sx={buttonTopStyle} onClick={() => setOpenModal(true)}>
                등록 +
              </Button>

              <Button
                disabled={[...(selectedIds?.ids ?? [])].length === 0}
                onClick={handleDelete}
              >
                선택 삭제
              </Button>
              <Button
                variant="contained"
                endIcon={<LogoutIcon />}
                sx={{
                  background: "#000",
                }}
                onClick={async () => {
                  try {
                    const res = await axios.post(
                      "/api/auth/logout",
                      {},
                      { withCredentials: true } // 세션 쿠키 주고받기 필수
                    );
                    sessionStorage.removeItem("user");
                    router.push("/auth/login");
                  } catch (err) {
                    alert("로그아웃 failed");
                  }
                }}
              >
                :)
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </div>

      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[100, 10]}
        checkboxSelection
        disableRowSelectionOnClick
        sx={{
          border: 0,
          "& .MuiDataGrid-columnHeaderCheckbox .MuiDataGrid-columnHeaderTitleContainer":
            {
              display: "none",
            },
          "& .MuiDataGrid-columnHeaders": {
            color: "#CCCCCC", // 글자색
            fontSize: "14px",
            // boxShadow: "2px 2px 16px rgb(106 145 227 / 35%)",
          },
          "& .MuiDataGrid-columnHeader": {
            background: "#000",
            // background:
            //   "linear-gradient(180deg,   #212121ff 0% , #000000ff 100% )",
          },
          ".MuiDataGrid-cell": {
            borderTop: "1px solid #404040ff",
          },
          ".MuiDataGrid-columnSeparator": {
            color: "#454545ff",
          },
          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
            outline: "none",
          },
        }}
        onRowSelectionModelChange={(newSelection) => {
          setSelectedIds(newSelection);
        }}
        rowSelectionModel={selectedIds}
        processRowUpdate={(newRow, oldRow) => {
          try {
            // DB 업데이트 요청
            // updateTodo(newRow);
            // updateRows(newRow, newRow);
            // if (!res.ok) throw new Error("DB 업데이트 실패");

            return newRow; // ✅ 성공 시 DataGrid 상태 업데이트
          } catch (error) {
            console.error(error);
            return oldRow; // ❌ 실패 시 rollback
          }
        }}
        onProcessRowUpdateError={(error) => {
          console.error("업데이트 중 오류:", error);
        }}
      />

      <PostEntry open={openModal} setOpenModal={setOpenModal} />
    </Paper>
  );
}
