"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
} from "../lib/api";
import { resType } from "../model/category";

export interface QuestionRow {
  sq_idx: number;
  st_idx: number;
  sq_question?: string;
  sq_answer?: string;
  sq_explain?: string;
  sq_is_answer?: string;
}

export function useAddQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (st_idx: string) => addQuestion(st_idx),
    onSuccess: (data: resType) => {
      if (data.status === "success") {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["todos"] });
      } else {
      }
    },
    onError: (error) => {
      console.error("에러 발생:", error);
    },
  });
}
export function useUpdateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updated: QuestionRow) => updateQuestion(updated),
    onSuccess: (data: resType) => {
      if (data.status === "success") {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["todos"] });
      } else {
      }
    },
    onError: (error) => {
      console.error("에러 발생:", error);
    },
  });
}
export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => deleteQuestion(ids),
    onSuccess: (data: resType) => {
      if (data.status === "success") {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["todos"] });
      } else {
      }
    },
    onError: (error) => {
      console.error("에러 발생:", error);
    },
  });
}

export default function useQuestionList(st_idx?: string, isTest?: boolean) {
  return useQuery({
    queryKey: ["questions", st_idx, isTest],
    queryFn: () => fetchQuestions(st_idx, isTest),
  });
}
