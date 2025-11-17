"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBoardList,
  fetchCategory,
  // addTodo,
  // updateTodo,
  addBoard,
  deleteBoard,
} from "@/lib/api";
import { resType } from "./category";

export interface BoardRow {
  b_reg_date?: string;
  b_writer?: string;
  b_content: string;
  b_subject: string;
  b_idx?: number;
}

export function useAddBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updated: BoardRow) => addBoard(updated),
    onSuccess: (data: resType) => {
      if (data.status === "success") {
        queryClient.invalidateQueries({ queryKey: ["boardList"] });
      } else {
      }
    },
    onError: (error) => {
      console.error("에러 발생:", error);
    },
  });
}
// export function useUpdateTodo() {
//   return useMutation({
//     mutationFn: (updated: TodoRow) => updateTodo(updated),

//     onError: (error) => {
//       console.error("에러 발생:", error);
//     },
//   });
// }
export function useDeleteBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => deleteBoard(ids),
    onSuccess: (data: resType) => {
      if (data.status === "success") {
        queryClient.invalidateQueries({ queryKey: ["boardList"] });
      } else {
      }
    },
    onError: (error) => {
      console.error("에러 발생:", error);
    },
  });
}
export function useCategory() {
  return useQuery({
    queryKey: ["category"],
    queryFn: () => fetchCategory(),
  });
}

export default function boardList($category?: string) {
  return useQuery({
    queryKey: ["boardList"],
    queryFn: () => getBoardList($category),
  });
}
