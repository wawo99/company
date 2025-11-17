export interface stockInfo {
  itmsNm: string;
  mrktCtg: string;
  clpr: string;
  vs: number;
  fltRt: number;
  mkp: number;
  hipr: number;
  lopr: number;
  trqu: number;
  trPrc: number;
  lstgStCnt: number;
  basDt: string;
  srtnCd: string;
  isinCd: string;
  mrktTotAmt: number;
}

export interface TodoParam {
  company_name?: string;
  base_value?: string;
  base_date?: string;
  position?: string;
  gpt_analysis?: string;
  chart_analysis?: string;
  comment?: string;
}
export interface resType {
  status: string;
  message: string;
}

export interface CategoryResType {
  ss_idx: number;
  ss_name: string;
  position?: string;
  base_value?: string;
  base_value_current?: string;
  base_date?: string;
  chart?: string;
}
