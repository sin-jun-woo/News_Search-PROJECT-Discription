// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/DataRangeFilter.jsx

// 1. React와 useCallback 훅을 가져옵니다.
// useCallback은 함수를 메모이제이션(기억)하여 불필요한 재생성을 방지하고 성능을 최적화하는 데 사용됩니다.
import React, { useCallback } from "react";

// 2. DataRangeFilter 컴포넌트를 정의합니다.
// 이 컴포넌트는 부모로부터 3개의 props를 받습니다:
// - from: 검색 시작일 문자열 (예: "2023-10-27")
// - to: 검색 종료일 문자열
// - onChange: 날짜가 변경되었을 때 부모 컴포넌트에 알리기 위한 콜백 함수
const DataRangeFilter = ({ from, to, onChange }) => {
  // 3. '시작일' input의 값이 변경될 때 호출될 함수를 정의합니다.
  // useCallback으로 감싸서, 'onChange'나 'to' prop이 변경되지 않는 한 함수를 새로 만들지 않습니다.
  const handleFromChange = useCallback(
    (event) => {
      // 부모로부터 받은 onChange 함수를 호출합니다.
      // 새로운 시작일(event.target.value)과 기존 종료일(to)을 객체에 담아 전달합니다.
      onChange({ from: event.target.value, to });
    },
    [onChange, to] // 이 함수는 onChange 또는 to가 바뀔 때만 재생성됩니다.
  );

  // 4. '종료일' input의 값이 변경될 때 호출될 함수를 정의합니다.
  const handleToChange = useCallback(
    (event) => {
      // 부모로부터 받은 onChange 함수를 호출합니다.
      // 기존 시작일(from)과 새로운 종료일(event.target.value)을 객체에 담아 전달합니다.
      onChange({ from, to: event.target.value });
    },
    [from, onChange] // 이 함수는 from 또는 onChange가 바뀔 때만 재생성됩니다.
  );

  // 5. '초기화' 버튼을 클릭했을 때 호출될 함수를 정의합니다.
  const handleReset = useCallback(() => {
    // 부모의 onChange 함수를 호출하여 시작일과 종료일을 모두 빈 문자열로 설정합니다.
    onChange({ from: "", to: "" });
  }, [onChange]); // 이 함수는 onChange가 바뀔 때만 재생성됩니다.

  // 6. JSX를 반환하여 날짜 범위 필터 UI를 렌더링합니다.
  return (
    // 전체 컨테이너 div. Tailwind CSS 클래스로 스타일이 적용됩니다.
    <div className="flex flex-col gap-3 rounded-3xl border-2 border-slate-300 bg-white px-5 py-4 shadow-sm">
      {/* 날짜 입력 필드와 초기화 버튼을 감싸는 div */}
      <div className="flex flex-wrap items-center gap-4">
        {/* 시작일 입력 섹션 */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-wide text-slate-500">
            시작일
          </span>
          <input
            type="date" // 브라우저 기본 날짜 선택기를 사용합니다.
            value={from} // input의 값을 부모로부터 받은 'from' prop과 동기화합니다.
            onChange={handleFromChange} // 값이 변경되면 handleFromChange 함수를 호출합니다.
            className="h-12 w-44 rounded-xl border-2 border-slate-300 px-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-200"
          />
        </div>
        {/* 종료일 입력 섹션 */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-wide text-slate-500">
            종료일
          </span>
          <input
            type="date"
            value={to} // input의 값을 부모로부터 받은 'to' prop과 동기화합니다.
            onChange={handleToChange} // 값이 변경되면 handleToChange 함수를 호출합니다.
            className="h-12 w-44 rounded-xl border-2 border-slate-300 px-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-200"
          />
        </div>
        {/* 초기화 버튼 */}
        <button
          type="button"
          onClick={handleReset} // 버튼을 클릭하면 handleReset 함수를 호출합니다.
          className="ml-auto rounded-full border-2 border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
        >
          초기화
        </button>
      </div>
      {/* 7. 장식용 아이콘 섹션. 현재 기능은 없으며 UI 디자인 요소로 보입니다. */}
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-slate-300">
          /
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-slate-300">
          /
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-slate-300">
          📅
        </span>
      </div>
    </div>
  );
};

// 8. DataRangeFilter 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default DataRangeFilter;
