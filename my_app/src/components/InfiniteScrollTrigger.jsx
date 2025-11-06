// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/components/InfiniteScrollTrigger.jsx

// 1. React와 필요한 훅(hook)인 useEffect, useRef를 가져옵니다.
import React, { useEffect, useRef } from "react";

// 2. InfiniteScrollTrigger 컴포넌트를 정의합니다.
// 이 컴포넌트는 무한 스크롤 기능을 구현하기 위해 사용됩니다.
// - disabled: true이면 Intersection Observer의 작동을 중지시킵니다. (예: 로딩 중이거나 더 이상 데이터가 없을 때)
// - onIntersect: 감시 대상 요소가 화면에 나타났을 때 실행할 콜백 함수입니다. (예: 다음 페이지 데이터 로드)
const InfiniteScrollTrigger = ({ disabled, onIntersect }) => {
  // 3. useRef를 사용해 감시할 DOM 요소를 가리킬 ref 객체를 생성합니다.
  // 이 ref는 아래에서 반환하는 <div>에 연결됩니다.
  const targetRef = useRef(null);

  // 4. useEffect를 사용해 컴포넌트가 렌더링되거나 의존성 배열([disabled, onIntersect])의 값이 변경될 때마다
  // Intersection Observer를 설정하거나 해제하는 로직을 수행합니다.
  useEffect(() => {
    // 5. ref에 연결된 실제 DOM 요소를 가져옵니다.
    const target = targetRef.current;
    // 6. 감시할 대상 요소가 없거나, 'disabled' prop이 true이면,
    // 아무 작업도 하지 않고 함수를 종료합니다.
    if (!target || disabled) {
      return undefined;
    }

    // 7. Intersection Observer 인스턴스를 생성합니다.
    // 이 API는 특정 요소가 뷰포트(화면)에 들어오거나 나가는 것을 비동기적으로 감지합니다.
    const observer = new IntersectionObserver(
      // 8. Observer의 콜백 함수입니다. 감시하는 요소의 상태가 변경될 때마다 호출됩니다.
      (entries) => {
        // entries 배열에는 감시 중인 모든 요소의 정보가 담겨 있습니다. (여기서는 하나)
        entries.forEach((entry) => {
          // 9. entry.isIntersecting이 true이면, 해당 요소가 뷰포트와 교차하고 있다는 의미입니다.
          // 즉, 화면에 보이게 되면 부모 컴포넌트로부터 받은 onIntersect 함수를 호출합니다.
          if (entry.isIntersecting) {
            onIntersect();
          }
        });
      },
      // 10. Observer의 옵션 객체입니다.
      {
        // rootMargin은 뷰포트의 경계를 확장하는 역할을 합니다.
        // "200px"로 설정하면, 실제 뷰포트에 들어오기 200px 전에 isIntersecting이 true가 됩니다.
        // 이를 통해 사용자가 스크롤을 맨 아래까지 내리기 전에 미리 다음 데이터를 로드하여 부드러운 경험을 제공할 수 있습니다.
        rootMargin: "200px",
      }
    );

    // 11. 생성된 observer가 'target' 요소의 가시성 변화를 감시하도록 시작합니다.
    observer.observe(target);

    // 12. useEffect의 클린업(cleanup) 함수입니다.
    // 컴포넌트가 언마운트되거나, 의존성 배열의 값이 변경되어 이 effect가 다시 실행되기 직전에 호출됩니다.
    // observer.disconnect()를 호출하여 더 이상 감시하지 않도록 하여 메모리 누수를 방지합니다.
    return () => {
      observer.disconnect();
    };
  }, [disabled, onIntersect]); // 이 effect는 disabled 또는 onIntersect 함수가 변경될 때마다 다시 실행됩니다.

  // 13. 실제 화면에 렌더링될 JSX입니다.
  // 높이가 1px인 보이지 않는 div를 생성하고, 위에서 만든 targetRef를 연결합니다.
  // 이 div가 바로 Intersection Observer가 감시하는 '대상'이 됩니다.
  return <div ref={targetRef} className="h-1 w-full" />;
};

// 14. InfiniteScrollTrigger 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default InfiniteScrollTrigger;
