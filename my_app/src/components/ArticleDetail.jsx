// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/ArticleDetail.jsx

// 1. React와 Redux, React Router에서 필요한 훅(hook)들을 가져옵니다.
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useParams } from "react-router-dom";
// 2. articlesSlice에서 정의한 액션 생성자 함수를 가져옵니다.
import { setSelectedArticle } from "../features/articles/articlesSlice";

// 3. ArticleDetail 컴포넌트를 정의합니다.
const ArticleDetail = () => {
  // 4. Redux의 dispatch 함수를 사용하기 위해 준비합니다. 액션을 스토어에 전달하는 역할을 합니다.
  const dispatch = useDispatch();
  // 5. URL 파라미터에서 'articleId'를 추출합니다. (예: /article/some-id 에서 'some-id' 부분)
  const { articleId } = useParams();
  // 6. 현재 URL의 위치 정보를 가져옵니다. Link 컴포넌트에서 전달된 state를 확인하기 위해 사용합니다.
  const location = useLocation();

  // 7. Redux 스토어에서 현재 기사 목록(articles)과 선택된 기사(selectedArticle) 상태를 가져옵니다.
  const articles = useSelector((state) => state.articles.articles);
  const selectedArticle = useSelector(
    (state) => state.articles.selectedArticle
  );

  // 8. useMemo를 사용해 URL의 articleId와 일치하는 기사를 기사 목록(articles)에서 찾습니다.
  // articleId나 articles 배열이 변경될 때만 이 연산을 다시 수행하여 성능을 최적화합니다.
  const listMatch = useMemo(() => {
    if (!articleId) {
      return null;
    }
    // 기사 목록을 순회하며 URL을 인코딩한 값이 articleId와 같은 기사를 찾습니다.
    return articles.find(
      (item) => item.url && encodeURIComponent(item.url) === articleId
    );
  }, [articleId, articles]);

  // 9. 표시할 기사 데이터를 결정합니다. 여러 소스에서 데이터를 찾으며, 우선순위는 다음과 같습니다.
  // 1순위: location.state.article (Link 컴포넌트로 직접 전달받은 데이터)
  // 2순위: selectedArticle (Redux 스토어에 저장된 선택된 기사)
  // 3순위: listMatch (URL 파라미터를 이용해 전체 목록에서 찾은 기사)
  // 모두 없으면 null입니다.
  const article =
    location.state?.article || selectedArticle || listMatch || null;

  // 10. useEffect를 사용해 컴포넌트가 렌더링되거나 특정 값이 변경될 때 부가적인 작업을 수행합니다.
  // 이 효과는 페이지 새로고침 시에도 기사 데이터를 유지하는 역할을 합니다.
  useEffect(() => {
    // location.state에 article 데이터가 있으면, 가장 확실한 정보이므로
    // Redux 상태와 sessionStorage에 이 데이터를 저장합니다.
    if (location.state?.article) {
      dispatch(setSelectedArticle(location.state.article));
      try {
        sessionStorage.setItem(
          "selectedArticle",
          JSON.stringify(location.state.article)
        );
      } catch {}
      return; // 작업을 완료했으므로 함수를 종료합니다.
    }

    // 위에서 article을 이미 찾았다면 추가 작업을 할 필요가 없습니다.
    if (article) {
      return;
    }

    // article을 찾지 못한 경우 (예: 페이지를 새로고침한 경우), sessionStorage를 확인합니다.
    try {
      const cached = sessionStorage.getItem("selectedArticle");
      if (!cached) {
        return; // 캐시된 데이터가 없으면 종료합니다.
      }

      const parsed = JSON.parse(cached); // 캐시된 데이터를 JSON 객체로 변환합니다.
      // 캐시된 데이터가 유효하고, 현재 URL의 articleId와 일치하면
      // 이 데이터를 Redux 상태로 복원합니다.
      if (
        parsed?.url &&
        (!articleId || encodeURIComponent(parsed.url) === articleId)
      ) {
        dispatch(setSelectedArticle(parsed));
      }
    } catch {}
  }, [article, articleId, dispatch, location.state]);

  // 11. 표시할 'article' 데이터가 최종적으로 없으면, 사용자에게 오류 메시지를 보여줍니다.
  if (!article) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center gap-4 text-center">
        <p className="text-lg font-semibold text-slate-900">
          기사를 불러올 수 없습니다.
        </p>
        <p className="text-sm text-slate-500">
          목록에서 다시 기사를 선택하거나 새로운 검색을 시도해 주세요.
        </p>
        <Link
          to="/"
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          기사 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  // 12. 기사 발행일을 한국 시간 형식으로 보기 좋게 변환합니다.
  const publishedAt = article.publishedAt
    ? new Date(article.publishedAt).toLocaleString("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "발행일 정보 없음";

  // 13. 'article' 데이터가 있으면, 상세 페이지 UI를 렌더링합니다.
  return (
    <article className="mx-auto flex min-h-[60vh] max-w-4xl flex-col gap-6 rounded-3xl border-2 border-slate-300 bg-white p-6 shadow-sm md:p-10">
      {/* 페이지 상단: 목록으로 돌아가기 링크, 제목, 메타 정보 */}
      <div className="flex flex-col gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          ← 기사 목록으로
        </Link>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-slate-900">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            {article.author && <span>작성자 {article.author}</span>}
            <span>{publishedAt}</span>
            {article.source?.name && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
                {article.source.name}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 기사 대표 이미지가 있으면 표시합니다. */}
      {article.urlToImage && (
        <div className="overflow-hidden rounded-2xl border border-slate-100">
          <img
            src={article.urlToImage}
            alt={article.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {/* 기사 본문 내용 */}
      <div className="flex flex-col gap-4 text-base leading-relaxed text-slate-700">
        {article.content ? (
          <p>{article.content}</p>
        ) : (
          // content가 없을 경우 description을 대신 보여줍니다.
          <p>{article.description || "기사 전문을 불러올 수 없습니다."}</p>
        )}
      </div>

      {/* 원문 기사로 이동하는 링크 */}
      <a
        href={article.url}
        target="_blank" // 새 탭에서 링크를 엽니다.
        rel="noopener noreferrer" // 보안을 위한 속성
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        원문으로 이동하기 ↗
      </a>
    </article>
  );
};

// 14. ArticleDetail 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default ArticleDetail;
