// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/HomePage.jsx

// 1. React와 필요한 훅(hook)들을 가져옵니다.
import React, { useCallback, useEffect, useMemo, useState } from "react";
// 2. 검색 바 컴포넌트를 가져옵니다.
import SearchBar from "./SearchBar";
// 3. Redux 훅(useDispatch, useSelector)을 가져옵니다.
import { useDispatch, useSelector } from "react-redux";
// 4. Redux 'articles' 슬라이스에서 정의한 액션 생성자 함수와 비동기 thunk를 가져옵니다.
import {
  clearArticles,
  fetchArticles,
  setDateRange,
  setKeyword,
  setSelectedArticle,
} from "../features/articles/articlesSlice";
// 5. 날짜 범위 필터, 달력 미리보기, 기사 목록, 무한 스크롤 트리거 컴포넌트를 가져옵니다.
import DataRangeFilter from "./DataRangeFilter";
import CalendarPreview from "./CalendarPreview";
import ArticleList from "./ArticleList";
import InfiniteScrollTrigger from "./InfiniteScrollTrigger";

// 6. HomePage 컴포넌트를 정의합니다. 이 컴포넌트가 메인 페이지의 전체 레이아웃과 로직을 담당합니다.
const HomePage = () => {
  // 7. Redux의 dispatch 함수를 사용하기 위해 준비합니다. 액션을 스토어에 전달하는 역할을 합니다.
  const dispatch = useDispatch();
  // 8. useSelector 훅을 사용해 Redux 스토어의 'articles' 상태를 가져옵니다.
  // 필요한 상태들을 구조 분해 할당으로 각각의 변수에 저장합니다.
  const {
    keyword, // 검색 키워드
    from, // 검색 시작일
    to, // 검색 종료일
    articles, // 불러온 기사 목록
    status, // 데이터 로딩 상태 ('idle', 'loading', 'succeeded', 'failed')
    error, // 에러 메시지
    hasMore, // 더 불러올 기사가 있는지 여부
    page, // 현재 페이지 번호
    totalResults, // 전체 검색 결과 수
  } = useSelector((state) => state.articles);

  // 9. 검색창(SearchBar)의 입력 값을 관리하기 위한 로컬 상태(state)를 정의합니다.
  // Redux 상태(keyword)와 별도로 관리하여, 사용자가 입력하는 동안에는 Redux 상태를 변경하지 않습니다.
  const [searchValue, setSearchValue] = useState(keyword);

  // 10. useEffect를 사용해 Redux의 'keyword' 상태가 변경되면,
  // 로컬 'searchValue' 상태도 동기화시켜줍니다.
  useEffect(() => {
    setSearchValue(keyword);
  }, [keyword]);

  // 11. 검색 버튼을 눌렀을 때 실행될 함수를 정의합니다.
  // useCallback으로 감싸서 불필요한 함수 재생성을 방지합니다.
  const handleSearchSubmit = useCallback(() => {
    const trimmed = searchValue.trim(); // 입력값의 양쪽 공백을 제거합니다.
    // 공백 제거 후 내용이 없으면, 모든 관련 상태를 초기화하고 함수를 종료합니다.
    if (!trimmed) {
      setSearchValue("");
      dispatch(setKeyword(""));
      dispatch(clearArticles());
      return;
    }

    // 유효한 검색어가 있으면 Redux 상태를 업데이트하고,
    dispatch(setKeyword(trimmed));
    // 첫 페이지(page: 1) 기사를 가져오는 비동기 액션을 디스패치합니다.
    dispatch(
      fetchArticles({
        keyword: trimmed,
        from,
        to,
        page: 1,
      })
    );
  }, [dispatch, from, searchValue, to]);

  // 12. 날짜 범위 필터의 값이 변경될 때 실행될 함수입니다.
  const handleDataChange = useCallback(
    ({ from: nextFrom, to: nextTo }) => {
      // 변경된 날짜 범위를 Redux 상태에 반영합니다.
      dispatch(setDateRange({ from: nextFrom, to: nextTo }));

      // 검색 키워드가 없으면 API를 호출하지 않고 종료합니다.
      if (!keyword.trim()) {
        return;
      }
      // 키워드가 있으면, 새로운 날짜 범위로 첫 페이지 기사를 다시 검색합니다.
      dispatch(
        fetchArticles({
          keyword,
          from: nextFrom,
          to: nextTo,
          page: 1,
        })
      );
    },
    [dispatch, keyword]
  );

  // 13. 무한 스크롤로 다음 페이지를 로드할 때 실행될 함수입니다.
  const handleLoadMore = useCallback(() => {
    // 이미 로딩 중이거나 더 이상 불러올 기사가 없으면 함수를 종료합니다.
    if (status === "loading" || !hasMore) {
      return;
    }

    // 다음 페이지(page + 1)의 기사를 가져오는 액션을 디스패치합니다.
    dispatch(
      fetchArticles({
        keyword,
        from,
        to,
        page: page + 1,
      })
    );
  }, [dispatch, from, hasMore, keyword, page, status, to]);

  // 14. 사용자가 기사 카드를 클릭(선택)했을 때 실행될 함수입니다.
  const handleSelectArticle = useCallback(
    (article) => {
      // 선택된 기사 정보를 Redux 상태에 저장합니다.
      dispatch(setSelectedArticle(article));
      // 페이지를 새로고침해도 상세 페이지 데이터를 유지할 수 있도록 sessionStorage에 저장합니다.
      try {
        sessionStorage.setItem("selectedArticle", JSON.stringify(article));
      } catch {}
    },
    [dispatch]
  );

  // 15. 페이지 상단에 표시될 요약 정보를 계산합니다.
  // useMemo를 사용해 관련 상태가 변경될 때만 이 값을 다시 계산하여 성능을 최적화합니다.
  const metaSummary = useMemo(() => {
    if (!keyword.trim()) {
      return "상단 검색창에 회사명을 입력하면 관련 기사가 나타납니다.";
    }

    if (status === "succeeded" && totalResults) {
      return `총 ${totalResults.toLocaleString()}건의 기사를 찾았습니다.`;
    }

    if (status === "failed" && error) {
      return error;
    }

    return "최신 기사를 빠르게 확인해 보세요";
  }, [error, keyword, status, totalResults]);

  // 16. JSX를 반환하여 홈 페이지의 전체 UI를 렌더링합니다.
  return (
    <div className="flex flex-col gap-6">
      {/* 페이지 헤더: 제목과 요약 정보 표시 */}
      <header className="flex flex-col gap-2 rounded-3xl border-2 border-slate-300 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">기업 뉴스 검색</h1>
        <p className="text-sm text-slate-600 ">{metaSummary}</p>
      </header>

      {/* 검색 및 필터 섹션: 반응형 그리드 레이아웃 적용 */}
      <section className="grid gap-6 md:grid-cols-[2fr,1fr]">
        {/* 왼쪽: 검색 바 */}
        <div className="rounded-3xl border-2 border-slate-300 bg-white p-6 shadow-sm">
          <SearchBar
            keyword={searchValue}
            onChange={setSearchValue}
            onSubmit={handleSearchSubmit}
            isLoading={status === "loading" && articles.length === 0}
          />
        </div>
        {/* 오른쪽: 날짜 필터와 달력 미리보기 */}
        <div className="flex flex-col gap-4">
          <DataRangeFilter from={from} to={to} onChange={handleDataChange} />
          <CalendarPreview from={from} to={to} />
        </div>
      </section>

      {/* 기사 목록 표시 */}
      <ArticleList
        articles={articles}
        status={status}
        error={error}
        onSelect={handleSelectArticle}
      />

      {/* 무한 스크롤을 위한 트리거 컴포넌트 */}
      <InfiniteScrollTrigger
        disabled={!hasMore || status === "loading"}
        onIntersect={handleLoadMore}
      />
    </div>
  );
};

// 17. HomePage 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default HomePage;
