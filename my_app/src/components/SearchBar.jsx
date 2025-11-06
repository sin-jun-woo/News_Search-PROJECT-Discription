// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/SearchBar.jsx

// 1. React와 useCallback 훅을 가져옵니다.
// useCallback은 함수를 메모이제이션하여 불필요한 재생성을 방지하고 성능을 최적화하는 데 사용됩니다.
import React, { useCallback } from "react";

// 2. SearchBar 컴포넌트를 정의합니다.
// 이 컴포넌트는 부모로부터 4개의 props를 받습니다:
// - keyword: 검색창에 표시될 현재 검색어
// - onChange: 검색창의 내용이 변경될 때 호출될 함수
// - onSubmit: 검색 버튼을 클릭하거나 Enter 키를 눌렀을 때 호출될 함수
// - isLoading: 데이터 로딩 중인지 여부를 나타내는 boolean 값
const SearchBar = ({ keyword, onChange, onSubmit, isLoading }) => {
  // 3. 폼(form)이 제출될 때 실행될 함수를 정의합니다.
  // useCallback으로 감싸서, 'onSubmit' prop이 변경되지 않는 한 함수를 새로 만들지 않습니다.
  const handleSubmit = useCallback(
    (event) => {
      // 4. 폼 제출 시 브라우저가 기본적으로 수행하는 페이지 새로고침 동작을 막습니다.
      event.preventDefault();
      // 5. 부모 컴포넌트로부터 받은 onSubmit 함수를 호출합니다.
      onSubmit();
    },
    [onSubmit] // 이 함수는 onSubmit prop이 바뀔 때만 재생성됩니다.
  );

  // 6. JSX를 반환하여 검색 바 UI를 렌더링합니다.
  return (
    // <form> 태그를 사용하며, 제출 이벤트가 발생하면 위에서 정의한 handleSubmit 함수가 실행됩니다.
    <form onSubmit={handleSubmit} className="relative flex w-full">
      {/* 돋보기 아이콘. 실제 기능은 없으며 시각적인 요소입니다. */}
      <span
        // pointer-events-none: 이 요소는 마우스 이벤트를 받지 않으므로, 아래에 있는 input이 클릭됩니다.
        className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-lg text-slate-400"
        // aria-hidden="true": 스크린 리더가 이 아이콘을 읽지 않도록 설정합니다.
        aria-hidden="true"
      >
        🔍
      </span>
      {/* 검색어 입력 필드 */}
      <input
        type="search" // 'search' 타입은 입력 필드에 'x' 버튼(내용 지우기)을 표시할 수 있습니다.
        placeholder="회사명을 입력해 기사를 검색하세요 (예: 애플)" // 입력 필드가 비어있을 때 보여줄 안내 문구
        // Tailwind CSS 클래스로 스타일을 지정합니다. (높이, 너비, 둥근 모서리, 테두리, 배경색, 안쪽 여백 등)
        className="h-14 w-full rounded-full border-2 border-slate-400 bg-white pl-12 pr-32 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-200"
        // input의 값을 부모로부터 받은 'keyword' prop과 동기화합니다.
        value={keyword}
        // 값이 변경될 때마다 부모로부터 받은 onChange 함수를 호출하여, 변경된 값을 전달합니다.
        onChange={(event) => onChange(event.target.value)}
      />
      {/* 검색 버튼 */}
      <button
        type="submit" // 이 버튼을 클릭하면 form의 onSubmit 이벤트가 발생합니다.
        // Tailwind CSS 클래스로 스타일을 지정합니다. (위치, 모양, 색상, 글꼴, 전환 효과 등)
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:bg-slate-300"
        // isLoading prop이 true이면 버튼을 비활성화(disabled)합니다.
        disabled={isLoading}
      >
        {/* isLoading 값에 따라 버튼의 텍스트를 "검색 중..." 또는 "검색"으로 다르게 표시합니다. */}
        {isLoading ? "검색 중..." : "검색"}
      </button>
    </form>
  );
};

// 7. SearchBar 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default SearchBar;
