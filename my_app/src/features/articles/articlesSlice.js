// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/features/articles/articlesSlice.js

// 1. Redux Toolkit에서 createAsyncThunk와 createSlice 함수를 가져옵니다.
// createAsyncThunk: 비동기 로직(예: API 호출)을 처리하는 액션을 만들기 위해 사용됩니다.
// createSlice: 리듀서와 액션을 함께 정의하여 Redux 상태 로직을 간편하게 작성하게 해줍니다.
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// 2. 한 페이지에 불러올 기사의 수를 상수로 정의합니다.
const PAGE_SIZE = 20;

// 3. 'fetchArticles'라는 이름의 비동기 thunk 액션을 생성합니다.
// 이 함수는 News API를 호출하여 기사 데이터를 가져오는 역할을 합니다.
export const fetchArticles = createAsyncThunk(
  "articles/fetchArticles", // 이 액션의 고유한 타입 문자열입니다. (예: 'articles/fetchArticles/pending')
  // 비동기 작업을 수행하는 함수입니다. 첫 번째 인자로 컴포넌트에서 넘겨준 값(payload), 두 번째 인자로 thunk API 객체를 받습니다.
  async ({ keyword, from, to, page = 1 }, { rejectWithValue }) => {
    // 검색어의 양쪽 공백을 제거합니다.
    const trimmedKeyword = keyword.trim();
    // 검색어가 없으면 에러 메시지와 함께 작업을 중단합니다.
    if (!trimmedKeyword) {
      return rejectWithValue("검색어를 입력해주세요.");
    }

    // 환경 변수에서 News API 키를 가져옵니다.
    const apiKey = process.env.REACT_APP_NEWS_API_KEY;
    // API 키가 없으면 에러 메시지와 함께 작업을 중단합니다.
    if (!apiKey) {
      return rejectWithValue(
        "환경 변수 REACT_APP_NEWS_API_KEY를 설정한 뒤 다시 시도해주세요."
      );
    }

    // API 요청에 사용할 URL 쿼리 파라미터를 생성합니다.
    const params = new URLSearchParams({
      q: trimmedKeyword, // 검색어
      apiKey, // API 키
      pageSize: PAGE_SIZE.toString(), // 페이지 당 결과 수
      page: page.toString(), // 요청할 페이지 번호
      sortBy: "publishedAt", // 최신순으로 정렬
      language: "en", // 영어 기사만 검색 (API 정책상 개발자 플랜에서는 일부 언어만 지원될 수 있음)
    });

    // 시작일(from)이 있으면 파라미터에 추가합니다.
    if (from) {
      params.append("from", from);
    }

    // 종료일(to)이 있으면 파라미터에 추가합니다.
    if (to) {
      params.append("to", to);
    }

    // 완성된 URL로 fetch API를 사용해 네트워크 요청을 보냅니다.
    const response = await fetch(
      `https://newsapi.org/v2/everything?${params.toString()}`
    );

    // 응답이 성공적이지 않으면(HTTP 상태 코드가 2xx가 아니면) 에러를 처리합니다.
    if (!response.ok) {
      const message = `뉴스 API 호출에 실패했습니다. (status: ${response.status})`;
      return rejectWithValue(message);
    }

    // 응답 본문을 JSON 형태로 파싱합니다.
    const data = await response.json();

    // API 응답 자체에 에러 상태가 포함된 경우를 처리합니다.
    if (data.status !== "ok") {
      return rejectWithValue(
        data.message || "뉴스 데이터를 불러오지 못했습니다."
      );
    }

    // 성공적으로 데이터를 가져왔으면, 필요한 데이터만 객체로 묶어 반환합니다.
    // 이 반환값은 extraReducers의 'fulfilled' 상태에서 action.payload로 전달됩니다.
    return {
      articles: data.articles ?? [], // 기사 배열 (없으면 빈 배열)
      totalResults: data.totalResults ?? 0, // 전체 결과 수 (없으면 0)
      page, // 현재 페이지 번호
    };
  }
);

// 4. 이 슬라이스(slice)의 초기 상태를 정의합니다.
const initialState = {
  keyword: "", // 검색어
  from: "", // 검색 시작일
  to: "", // 검색 종료일
  articles: [], // 불러온 기사 목록
  totalResults: 0, // 전체 검색 결과 수
  page: 1, // 현재 페이지
  status: "idle", // 데이터 로딩 상태: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null, // 에러 메시지
  hasMore: false, // 더 불러올 기사가 있는지 여부 (무한 스크롤용)
  selectedArticle: null, // 사용자가 선택한 기사 객체
};

// 5. 'articles'라는 이름의 슬라이스를 생성합니다.
const articlesSlice = createSlice({
  name: "articles", // 슬라이스의 이름
  initialState, // 초기 상태
  // 6. 동기적인 액션과 리듀서를 정의합니다. (내부적으로 Immer를 사용해 불변성 관리가 쉬워짐)
  reducers: {
    // 검색어를 변경하는 액션
    setKeyword(state, action) {
      state.keyword = action.payload;
      state.page = 1; // 새로운 검색이므로 페이지를 1로 리셋
    },
    // 날짜 범위를 변경하는 액션
    setDateRange(state, action) {
      const { from = "", to = "" } = action.payload || {};
      state.from = from;
      state.to = to;
      state.page = 1; // 날짜가 바뀌면 새로운 검색이므로 페이지를 1로 리셋
    },
    // 기사 관련 상태를 모두 초기화하는 액션
    clearArticles(state) {
      state.articles = [];
      state.totalResults = 0;
      state.page = 1;
      state.hasMore = false;
      state.status = "idle";
      state.error = null;
    },
    // 상세 페이지에서 볼 기사를 선택하는 액션
    setSelectedArticle(state, action) {
      state.selectedArticle = action.payload;
    },
  },
  // 7. 비동기 액션(createAsyncThunk로 만든 것)의 상태에 따라 리듀서를 정의합니다.
  extraReducers: (builder) => {
    builder
      // fetchArticles 액션이 'pending'(대기) 상태일 때 실행될 로직
      .addCase(fetchArticles.pending, (state, action) => {
        state.status = "loading"; // 상태를 '로딩 중'으로 변경
        state.error = null; // 이전 에러 메시지 초기화

        // 요청한 페이지가 1페이지이면(새로운 검색 또는 날짜 변경 시),
        // 기존 기사 목록을 비우고 시작합니다.
        if (action.meta.arg.page === 1) {
          state.articles = [];
          state.hasMore = false;
        }
      })
      // fetchArticles 액션이 'fulfilled'(성공) 상태일 때 실행될 로직
      .addCase(fetchArticles.fulfilled, (state, action) => {
        const { articles, totalResults, page } = action.payload;
        state.status = "succeeded"; // 상태를 '성공'으로 변경
        state.totalResults = totalResults;
        state.page = page;

        // 중복된 기사를 제거하기 위해 현재 기사 목록의 URL을 Set으로 만듭니다.
        const existingUrls = new Set(
          state.articles.map((article) => article.url)
        );

        if (page === 1) {
          // 1페이지인 경우, 받아온 기사로 목록을 완전히 교체합니다.
          state.articles = articles;
        } else {
          // 2페이지 이상인 경우(무한 스크롤), 중복되지 않은 새 기사만 필터링합니다.
          const newArticles = articles.filter(
            (article) => article.url && !existingUrls.has(article.url)
          );
          // 기존 기사 목록 뒤에 새 기사들을 추가합니다.
          state.articles = [...state.articles, ...newArticles];
        }

        // 현재 불러온 기사 수가 전체 결과 수보다 적고, 이번에 새로 불러온 기사가 있으면
        // 'hasMore'를 true로 설정하여 무한 스크롤이 계속 작동하도록 합니다.
        state.hasMore =
          state.articles.length < totalResults && (articles?.length ?? 0) > 0;
      })
      // fetchArticles 액션이 'rejected'(실패) 상태일 때 실행될 로직
      .addCase(fetchArticles.rejected, (state, action) => {
        state.status = "failed"; // 상태를 '실패'로 변경
        // rejectWithValue에서 전달한 값 또는 기본 에러 메시지를 저장합니다.
        state.error = action.payload || action.error.message;
      });
  },
});

// 8. 동기 액션 생성자 함수들을 export하여 컴포넌트에서 사용할 수 있게 합니다.
export const { setKeyword, setDateRange, clearArticles, setSelectedArticle } =
  articlesSlice.actions;

// 9. 슬라이스의 리듀서를 default로 export하여 Redux 스토어에서 사용할 수 있게 합니다.
export default articlesSlice.reducer;
