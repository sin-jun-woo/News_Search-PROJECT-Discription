// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/ArticleCard.jsx

// 1. react-router-dom에서 Link 컴포넌트를 가져옵니다.
// Link 컴포넌트는 페이지를 새로고침하지 않고 다른 경로로 이동할 수 있게 해주는 네비게이션 기능입니다.
import { Link } from "react-router-dom";

// 2. ArticleCard 컴포넌트를 정의합니다.
// 이 컴포넌트는 'article' 객체와 'onSelect' 함수를 props로 받습니다.
// 'article'은 표시할 기사 데이터이고, 'onSelect'은 카드를 클릭했을 때 실행될 함수입니다.
const ArticleCard = ({ article, onSelect }) => {
  // 3. 기사의 발행일(publishedAt)을 한국 시간 형식에 맞게 변환합니다.
  // 'article.publishedAt' 값이 있으면 'ko-KR' 로케일에 맞춰 "년 월 일 시:분" 형식으로 바꾸고,
  // 값이 없으면 "날짜 정보 없음"이라는 문자열을 사용합니다.
  const publishedAt = article.publishedAt
    ? new Date(article.publishedAt).toLocaleString("ko-KR", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "날짜 정보 없음";

  // 4. 기사의 URL을 사용하여 고유한 ID를 생성합니다.
  // URL은 웹 주소에 포함될 수 없는 특수 문자를 포함할 수 있으므로,
  // encodeURIComponent를 사용해 안전한 문자열로 변환합니다.
  // 이 ID는 기사 상세 페이지로 이동하는 경로에 사용됩니다.
  const articleId = article.url ? encodeURIComponent(article.url) : "";

  // 5. JSX를 반환하여 기사 카드 UI를 렌더링합니다.
  return (
    // <article> 태그로 전체 카드를 감쌉니다.
    // className에는 Tailwind CSS 클래스들이 적용되어 스타일을 정의합니다.
    // (flex, gap, rounded, border, bg, p, shadow, transition, hover 효과 등)
    <article className="flex flex-col gap-3 rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-sm transition hover:border-slate-900 hover:shadow-md">
      {/* 6. 카드 상단: 기사 제목과 발행일 */}
      <div className="flex items-center justify-between gap-3">
        {/* 기사 제목 */}
        <h2 className="text-lg font-semibold text-slate-900">
          {article.title}
        </h2>
        {/* 발행일 */}
        <span className="whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {publishedAt}
        </span>
      </div>
      {/* 7. 카드 본문: 기사 요약 내용 */}
      <p className="text-sm text-slate-600">
        {/* article.description이 있으면 그 값을, 없으면 "요약 정보가 제공되지 않았습니다."를 표시합니다. */}
        {article.description || "요약 정보가 제공되지 않았습니다."}
      </p>
      {/* 8. 카드 하단: 출처와 상세 보기 링크 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* article.source.name이 존재할 경우에만 출처를 표시합니다. */}
        {article.source?.name && (
          <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-500">
            {article.source.name}
          </span>
        )}
        {/* 9. '기사 자세히 보기' 링크 */}
        <Link
          // 이동할 경로를 지정합니다. 생성된 articleId를 사용해 동적 경로를 만듭니다.
          to={`/article/${articleId}`}
          // state prop을 통해 다음 페이지로 article 객체 전체를 전달합니다.
          // 이렇게 하면 상세 페이지에서 다시 API를 호출할 필요 없이 데이터를 바로 사용할 수 있습니다.
          state={{ article }}
          // 링크를 클릭하면 부모 컴포넌트로부터 받은 onSelect 함수를 실행합니다.
          // 현재 선택된 기사 정보를 Redux 상태에 저장하는 역할을 합니다.
          onClick={() => onSelect(article)}
          // Tailwind CSS로 링크 스타일을 지정합니다.
          className="ml-auto text-sm font-semibold text-slate-900 underline decoration-2 underline-offset-4 hover:text-slate-700"
        >
          기사 자세히 보기 →
        </Link>
      </div>
    </article>
  );
};

// 10. ArticleCard 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default ArticleCard;
