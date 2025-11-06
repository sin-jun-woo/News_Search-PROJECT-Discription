// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/App.js

// 1. react-router-dom에서 라우팅(경로 설정)에 필요한 컴포넌트들을 가져옵니다.
// - Navigate: 특정 경로로 사용자를 리디렉션(이동)시킬 때 사용합니다.
// - Route: 특정 경로(path)와 해당 경로에서 보여줄 컴포넌트(element)를 연결합니다.
// - Routes: 여러 개의 Route를 감싸는 컨테이너 역할을 합니다. URL과 일치하는 첫 번째 Route만 렌더링합니다.
import { Navigate, Route, Routes } from "react-router-dom";
// 2. 기사 상세 페이지 컴포넌트를 가져옵니다.
import ArticleDetail from "./components/ArticleDetail";
// 3. 메인 홈 페이지 컴포넌트를 가져옵니다.
import HomePage from "./components/HomePage";

// 4. App 컴포넌트를 정의합니다. 이 컴포넌트는 애플리케이션의 최상위 컴포넌트 역할을 합니다.
function App() {
  // 5. JSX를 반환하여 애플리케이션의 전체적인 구조와 레이아웃을 렌더링합니다.
  return (
    // 전체 앱을 감싸는 div. Tailwind CSS 클래스로 배경색과 최소 높이를 설정합니다.
    <div className="min-h-screen bg-slate-100">
      {/* 메인 콘텐츠 영역. <main> 태그를 사용합니다. */}
      {/* Tailwind CSS 클래스로 가운데 정렬, 최대 너비, 좌우/상하 안쪽 여백 등을 설정합니다. */}
      <main className="mx-auto w-full max-w-5xl px-4 py-8 md:py-12">
        {/* 6. <Routes> 컴포넌트는 URL 경로에 따라 어떤 컴포넌트를 보여줄지 결정하는 라우팅 영역입니다. */}
        <Routes>
          {/* 7. 첫 번째 라우트(Route) 설정 */}
          {/* path="/": 웹사이트의 루트 경로(예: http://localhost:3000/)에 해당합니다. */}
          {/* element={<HomePage />}: 이 경로로 접속하면 HomePage 컴포넌트를 렌더링합니다. */}
          <Route path="/" element={<HomePage />} />

          {/* 8. 두 번째 라우트(Route) 설정 - 동적 경로 */}
          {/* path="/article/:articleId": ':articleId'는 동적 세그먼트로, 어떤 값이든 올 수 있습니다. */}
          {/* (예: /article/some-unique-id-123) */}
          {/* element={<ArticleDetail />}: 이 패턴의 경로로 접속하면 ArticleDetail 컴포넌트를 렌더링합니다. */}
          {/* ArticleDetail 컴포넌트 내에서 useParams() 훅을 사용해 'articleId' 값을 가져올 수 있습니다. */}
          <Route path="/article/:articleId" element={<ArticleDetail />} />

          {/* 9. 와일드카드 라우트(Wildcard Route) 설정 */}
          {/* path="*": 위에서 정의된 어떤 경로와도 일치하지 않는 모든 경로를 의미합니다. (404 페이지 처리) */}
          {/* element={<Navigate to="/" replace />}: 일치하지 않는 경로로 접속 시, */}
          {/* 사용자를 메인 페이지("/")로 리디렉션합니다. */}
          {/* 'replace' 옵션은 브라우저 히스토리에서 잘못된 경로를 현재 경로로 대체하여, 뒤로 가기 버튼을 눌렀을 때 다시 잘못된 페이지로 돌아가지 않게 합니다. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {/* 10. 페이지 하단의 푸터(footer) 역할을 하는 장식용 div입니다. */}
      <div className="mt-6 h-6 w-full border-t-2 border-slate-300 bg-slate-200" />
    </div>
  );
}

// 11. App 컴포넌트를 다른 파일(주로 src/index.js)에서 사용할 수 있도록 내보냅니다.
export default App;
