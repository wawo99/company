const formatDateToYYYYMMDD = (date: Date | null | undefined): string => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // 0부터 시작하므로 +1
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
};

// 공휴일 목록 (YYYY-MM-DD 형식 배열)
const holidays = [
  "2025-01-01", // 신정
  "2025-03-01", // 삼일절
  "2025-05-05", // 어린이날
  "2025-06-06", // 현충일
  "2025-08-15", // 광복절
  "2025-10-03", // 개천절
  "2025-10-09", // 한글날
  "2025-12-25", // 크리스마스
  "2025-10-06", // 추석
  "2025-10-07", // 추석
  "2025-10-08", // 추석
  "2025-10-09", // 추석
];

/**
 * 다음 평일 날짜 구하기
 * @param {Date} date - 기준 날짜
 * @returns {Date} - 공휴일/주말을 제외한 다음 평일 날짜
 */
function getNextBusinessDay() {
  let next = new Date();
  next.setDate(next.getDate() + 1);

  while (true) {
    const day = next.getDay(); // 0: 일요일, 6: 토요일
    const ymd = next.toISOString().slice(0, 10);

    if (day !== 0 && day !== 6 && !holidays.includes(ymd)) {
      return next;
    }
    next.setDate(next.getDate() + 1);
  }
}

// 색상 맵
const colorMap = {
  key: "dodgerblue",
  value: "orangered",
  bracket: "grey",
  gubun: "lightseagreen",
};

// 들여쓰기 생성
function createIndentString(indent: number) {
  return "  ".repeat(indent);
}

// 객체/배열 판별
function isObject(val: unknown): boolean {
  return val !== null && typeof val === "object";
}

// key-value 출력
function printKeyValue(key: string | number, value: unknown, indent: number) {
  console.log(
    `${createIndentString(indent)}%c${key}: %c${value}`,
    `color: ${colorMap.key}`,
    `color: ${colorMap.value}`
  );
}

// 메인 출력 함수
function logStyleObject(
  obj: Record<string, unknown>,
  indent = 0,
  depthLimit = Infinity
) {
  if (indent / 2 >= depthLimit) {
    console.log(
      `${createIndentString(indent)}%c... (depth limit reached)`,
      `color: ${colorMap.gubun}`
    );
    return;
  }

  console.log(`${createIndentString(indent)}%c{`, `color: ${colorMap.bracket}`);

  for (const [k, v] of Object.entries(obj)) {
    if (Array.isArray(v)) {
      // 간단한 배열은 한 줄 출력
      if (v.every((item) => !isObject(item))) {
        console.log(
          `${createIndentString(indent + 1)}%c${k}: %c[${v.join(", ")}]`,
          `color: ${colorMap.key}`,
          `color: ${colorMap.value}`
        );
      } else {
        console.log(
          `${createIndentString(indent + 1)}%c${k}: [`,
          `color: ${colorMap.key}`
        );
        v.forEach((item, i) => {
          if (isObject(item) && !Array.isArray(item)) {
            logStyleObject(
              item as Record<string, unknown>,
              indent + 2,
              depthLimit
            );
          } else {
            printKeyValue(i, item, indent + 2);
          }
        });
        console.log(`${createIndentString(indent + 1)}]`);
      }
    } else if (isObject(v) && !Array.isArray(v)) {
      console.log(
        `${createIndentString(indent + 1)}%c${k}:`,
        `color: ${colorMap.key}`
      );
      logStyleObject(v as Record<string, unknown>, indent + 2, depthLimit);
    } else {
      printKeyValue(k, v, indent + 1);
    }
  }

  console.log(`${createIndentString(indent)}%c}`, `color: ${colorMap.bracket}`);
}

export { formatDateToYYYYMMDD, getNextBusinessDay, logStyleObject };
