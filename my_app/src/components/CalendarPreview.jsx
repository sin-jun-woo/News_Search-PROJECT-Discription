// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/CalendarPreview.jsx

// 1. React에서 필요한 훅(hook)들을 가져옵니다.
import { useEffect, useMemo, useState } from "react";

// 2. 달력의 요일을 표시하기 위한 상수 배열입니다.
const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

// 3. 날짜 문자열(예: "2023-10-27")을 Date 객체로 변환하는 헬퍼 함수입니다.
// 유효하지 않은 값이 들어오면 null을 반환합니다.
const parseToDate = (value) => {
  if (!value) {
    return null;
  }
  const parsed = new Date(value);
  // getTime()이 NaN을 반환하면 유효하지 않은 날짜입니다.
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed;
};

// 4. 두 Date 객체가 같은 날짜인지(년, 월, 일이 모두 같은지) 확인하는 헬퍼 함수입니다.
const isSameDay = (a, b) => {
  if (!a || !b) {
    return false;
  }
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
};

// 5. 특정 날짜(date)가 시작일(start)과 종료일(end) 사이에 포함되는지 확인하는 헬퍼 함수입니다.
const isWithinRange = (date, start, end) => {
  if (!start && !end) {
    return false;
  }
  const time = date.getTime();
  // 시작일과 종료일이 모두 있으면, 그 사이에 있는지 확인합니다.
  if (start && end) {
    return time >= start.getTime() && time <= end.getTime();
  }
  // 시작일만 있으면, 같은 날인지 확인합니다.
  if (start) {
    return isSameDay(date, start);
  }
  // 종료일만 있으면, 같은 날인지 확인합니다.
  if (end) {
    return isSameDay(date, end);
  }
  return false;
};

// 6. 특정 날짜(date)가 속한 달의 달력 데이터를 2차원 배열(주 단위)로 생성하는 함수입니다.
const createMonthMatrix = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1); // 이 달의 1일
  const lastDay = new Date(year, month + 1, 0); // 이 달의 마지막 날

  // 달력의 시작 날짜를 계산합니다 (1일이 시작하는 주의 일요일).
  const calendarStart = new Date(firstDay);
  calendarStart.setDate(firstDay.getDate() - firstDay.getDay());

  const weeks = []; // 주 단위로 날짜를 담을 배열
  const current = new Date(calendarStart); // 순회용 현재 날짜

  // 달력의 마지막 날을 지날 때까지 또는 6주가 찰 때까지 반복합니다.
  while (current <= lastDay || current.getDay() !== 0) {
    const week = [];
    for (let i = 0; i < 7; i += 1) {
      week.push({
        date: new Date(current), // 날짜 객체
        isCurrentMonth: current.getMonth() === month, // 현재 달에 속하는 날짜인지 여부
      });
      current.setDate(current.getDate() + 1); // 날짜를 하루 증가시킵니다.
    }
    weeks.push(week);
    if (weeks.length === 6) {
      break; // 달력은 최대 6주까지 표시합니다.
    }
  }

  return weeks;
};

// 7. CalendarPreview 컴포넌트를 정의합니다.
// 부모로부터 'from'(시작일)과 'to'(종료일) 문자열을 props로 받습니다.
const CalendarPreview = ({ from, to }) => {
  // 8. useMemo를 사용해 'from' 문자열이 바뀔 때만 Date 객체로 변환합니다.
  const fromDate = useMemo(() => parseToDate(from), [from]);
  // 9. useMemo를 사용해 'to' 문자열이 바뀔 때만 Date 객체로 변환합니다.
  const toDate = useMemo(() => parseToDate(to), [to]);

  // 10. 달력이 처음 표시할 월을 결정합니다. fromDate, toDate, 둘 다 없으면 오늘 날짜를 기준으로 합니다.
  const initialDate = useMemo(() => {
    if (fromDate) {
      return fromDate;
    }
    if (toDate) {
      return toDate;
    }
    return new Date();
  }, [fromDate, toDate]);

  // 11. 현재 달력에 표시되고 있는 월을 상태(state)로 관리합니다.
  const [currentDate, setCurrentDate] = useState(initialDate);

  // 12. useEffect를 사용해 initialDate가 변경되면(props가 바뀌면) 달력의 현재 월도 업데이트합니다.
  useEffect(() => {
    setCurrentDate(initialDate);
  }, [initialDate]);

  // 13. useMemo를 사용해 currentDate가 바뀔 때만 달력 데이터를 다시 계산합니다.
  const weeks = useMemo(() => createMonthMatrix(currentDate), [currentDate]);

  // 14. useMemo를 사용해 currentDate가 바뀔 때만 "YYYY년 M월" 형식의 레이블을 다시 생성합니다.
  const monthLabel = useMemo(
    () =>
      currentDate.toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
      }),
    [currentDate]
  );

  // 15. '이전 달' 버튼 클릭 시 currentDate를 한 달 전으로 변경하는 핸들러 함수입니다.
  const handlePrevMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  // 16. '다음 달' 버튼 클릭 시 currentDate를 한 달 후로 변경하는 핸들러 함수입니다.
  const handleNextMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  // 17. JSX를 반환하여 달력 UI를 렌더링합니다.
  return (
    <div className="flex flex-col gap-3 rounded-3xl border-2 border-slate-300 bg-white p-4 shadow-sm">
      {/* 달력 헤더: 이전/다음 달 버튼과 현재 월 표시 */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-300 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
          aria-label="이전 달"
        >
          ‹
        </button>
        <p className="text-sm font-semibold text-slate-900">{monthLabel}</p>
        <button
          type="button"
          onClick={handleNextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-300 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
          aria-label="다음 달"
        >
          ›
        </button>
      </div>
      {/* 요일 레이블 (일, 월, 화...) */}
      <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500">
        {DAY_LABELS.map((label) => (
          <span key={label} className="py-1">
            {label}
          </span>
        ))}
      </div>
      {/* 날짜 그리드 */}
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {/* 2차원 배열인 weeks를 1차원으로 펴서(flat) 각 날짜를 순회합니다. */}
        {weeks.flat().map(({ date, isCurrentMonth }) => {
          // 이 날짜가 선택된 범위 내에 있는지 확인합니다.
          const inRange = isWithinRange(date, fromDate, toDate);
          // 이 날짜가 선택 범위의 시작일 또는 종료일인지 확인합니다.
          const isEdge = isSameDay(date, fromDate) || isSameDay(date, toDate);

          return (
            <span
              key={date.toISOString()} // 각 날짜에 고유한 key를 부여합니다.
              // 조건에 따라 동적으로 CSS 클래스를 적용합니다.
              className={[
                "flex h-10 items-center justify-center rounded-xl border-2",
                // 현재 달에 속한 날짜와 아닌 날짜의 스타일을 다르게 합니다.
                isCurrentMonth
                  ? "border-slate-300 text-slate-700"
                  : "border-slate-200 text-slate-300",
                // 선택 범위에 포함되면 배경색을 변경합니다.
                inRange ? "bg-slate-900 text-white border-slate-900" : "",
                // 범위의 시작/종료일이면 테두리 효과를 줍니다.
                isEdge ? "ring-2 ring-offset-2 ring-slate-400" : "",
              ]
                .filter(Boolean) // 빈 문자열을 제거하고
                .join(" ")} // 공백으로 합쳐 최종 클래스 문자열을 만듭니다.
            >
              {date.getDate()}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// 18. CalendarPreview 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default CalendarPreview;
