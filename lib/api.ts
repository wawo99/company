import { TodoParam, resType } from "@/model/category";
import { BoardRow } from "@/model/board";
import { QuestionRow } from "@/model/question";
import api from "@/util/axiosInstance";

export const fetchCategory = async () => {
  const res = await api.post("/api/study/categoryList");
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const getBoardList = async ($category?: string) => {
  const res = await api.post("/api/board/list", {
    category: $category,
  });
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const addTodo = async (): Promise<resType> => {
  console.log("TEST addTodo called");
  const res = await api.post("/api/study/addTodo");
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const addBoard = async ($updated: BoardRow): Promise<resType> => {
  console.log("TEST addBoard called");
  const res = await api.post("/api/board/add", $updated);
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const deleteBoard = async ($ids: string[]): Promise<resType> => {
  console.log("TEST deleteBoard called");
  const res = await api.post("/api/board/delete", { ids: $ids });
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const fetchQuestions = async (st_idx?: string, isTest?: boolean) => {
  const res = await api.post("/api/study/questionList", {
    st_idx,
    isTest,
  });
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const addQuestion = async (st_idx: string): Promise<resType> => {
  console.log("TEST addQuestion called");
  const res = await api.post("/api/study/addQuestion", { st_idx });
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const updateQuestion = async (
  $updated: QuestionRow
): Promise<resType> => {
  console.log("TEST updateQuestion called");
  const res = await api.post("/api/study/updateQuestion", $updated);
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};

export const deleteQuestion = async ($ids: string[]): Promise<resType> => {
  console.log("TEST deleteQuestion called");
  const res = await api.post("/api/study/deleteQuestion", { ids: $ids });
  if (res.status !== 200) throw new Error("데이터를 불오지 못했습니다");
  return res.data;
};
