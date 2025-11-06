// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/ArticleList.jsx

// 1. ArticleCard 컴포넌트를 가져옵니다. 이 컴포넌트는 개별 기사 항목을 표시하는 데 사용됩니다.
import ArticleCard from "./ArticleCard";

// 2. ArticleList 컴포넌트를 정의합니다.
// 이 컴포넌트는 부모로부터 4개의 props를 받습니다:
// - articles: 표시할 기사 데이터 배열
// - status: 데이터 로딩 상태 ('idle', 'loading', 'succeeded', 'failed')
// - error: 로딩 실패 시 에러 메시지
// - onSelect: 사용자가 특정 기사를 선택했을 때 호출될 함수
const ArticleList = ({ articles, status, error, onSelect }) => {
  // 3. 아직 검색이 시작되지 않은 초기 상태('idle')일 때의 UI를 정의합니다.
  if (status === "idle") {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-400 bg-slate-50 p-10 text-center text-sm text-slate-500">
        검색창에 회사 이름을 입력해 최신 기사를 확인해 보세요.
      </div>
    );
  }

  // 4. 첫 페이지 데이터를 로딩 중이고, 아직 화면에 표시할 기사가 없을 때의 UI를 정의합니다.
  // 큰 로딩 스피너와 함께 메시지를 보여줍니다.
  if (status === "loading" && articles.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-slate-300 bg-white p-10 text-sm text-slate-500">
        <span className="flex h-12 w-12 animate-spin items-center justify-center rounded-full border-4 border-slate-200 border-t-slate-900" />
        데이터를 불러오는 중입니다…
      </div>
    );
  }

  // 5. 데이터 로딩에 실패했을 때('failed')의 UI를 정의합니다.
  // 에러 메시지를 빨간색 배경의 박스에 표시합니다.
  if (status === "failed") {
    return (
      <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-6 text-sm text-red-700">
        {error || "알 수 없는 오류가 발생했습니다. 잠시 후 다시 시도해주세요."}
      </div>
    );
  }

  // 6. 데이터 로딩은 성공했지만, 검색 결과가 하나도 없을 때의 UI를 정의합니다.
  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        검색 결과가 없습니다. 다른 키워드로 다시 검색해 보세요.
      </div>
    );
  }

  // 7. 위 모든 조건에 해당하지 않으면 (즉, 표시할 기사가 하나 이상 있으면) 기사 목록을 렌더링합니다.
  return (
    <div className="flex flex-col gap-4">
      {/* 8. 'articles' 배열을 순회하며 각 기사(article)에 대해 ArticleCard 컴포넌트를 생성합니다. */}
      {articles.map((article) => {
        // React가 각 항목을 효율적으로 식별하고 업데이트할 수 있도록 고유한 'key' prop을 생성합니다.
        // 기사 URL이 있으면 그것을 사용하고, 없으면 제목과 발행일을 조합하여 고유 키를 만듭니다.
        const key = article.url || `${article.title}-${article.publishedAt}`;
        return <ArticleCard key={key} article={article} onSelect={onSelect} />;
      })}
      {/* 9. 무한 스크롤로 다음 페이지를 로딩 중일 때('loading' 상태) 목록 하단에 작은 로딩 스피너를 표시합니다. */}
      {status === "loading" && (
        <div className="flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white p-4 text-sm text-slate-500">
          <span className="flex h-6 w-6 animate-spin items-center justify-center rounded-full border-2 border-slate-200 border-t-slate-900" />
          다음 기사들을 불러오는 중입니다…
        </div>
      )}
    </div>
  );
};

// 10. ArticleList 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default ArticleList;
