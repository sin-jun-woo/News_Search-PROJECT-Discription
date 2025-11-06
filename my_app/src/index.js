// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/index.js

// 1. React 라이브러리를 가져옵니다. JSX를 사용하기 위해 필요합니다.
import React from "react";
// 2. React 애플리케이션을 DOM에 렌더링하는 데 필요한 ReactDOM 클라이언트 API를 가져옵니다.
import ReactDOM from "react-dom/client";
// 3. 전역 CSS 스타일 시트인 'index.css'를 가져옵니다.
// 이 파일에 정의된 스타일은 애플리케이션 전체에 적용됩니다.
import "./index.css";
// 4. 애플리케이션의 최상위 컴포넌트인 'App'을 가져옵니다.
import App from "./App";
// 5. 웹 성능 측정을 위한 'reportWebVitals' 함수를 가져옵니다.
import reportWebVitals from "./reportWebVitals";
// 6. Redux 스토어를 React 컴포넌트에 제공하기 위한 'Provider' 컴포넌트를 가져옵니다.
import { Provider } from "react-redux";
// 7. 클라이언트 측 라우팅을 위해 'BrowserRouter' 컴포넌트를 가져옵니다.
import { BrowserRouter } from "react-router-dom";
// 8. Redux 스토어 설정을 가져옵니다.
import store from "./store";

// 9. React 애플리케이션이 마운트될 DOM 요소를 생성합니다.
// HTML 파일(일반적으로 public/index.html)에 id가 "root"인 요소가 있어야 합니다.
const root = ReactDOM.createRoot(document.getElementById("root"));

// 10. React 애플리케이션을 DOM에 렌더링합니다.
root.render(
  // 11. <React.StrictMode>는 개발 모드에서 잠재적인 문제를 감지하기 위한 도구입니다.
  // 프로덕션 빌드에는 영향을 미치지 않습니다.
  <React.StrictMode>
    {/* 12. <Provider> 컴포넌트는 Redux 스토어를 React 컴포넌트 트리에 제공합니다. */}
    {/* 이렇게 하면 하위 컴포넌트들이 connect()나 useSelector() 훅을 통해 스토어에 접근할 수 있습니다. */}
    <Provider store={store}>
      {/* 13. <BrowserRouter>는 HTML5 History API를 사용하여 UI를 URL과 동기화합니다. */}
      {/* 이 컴포넌트 내부에 정의된 <Route>들이 URL 변경에 따라 적절한 컴포넌트를 렌더링합니다. */}
      <BrowserRouter>
        {/* 14. 애플리케이션의 최상위 컴포넌트인 <App />을 렌더링합니다. */}
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

// 15. 웹 성능 측정을 시작합니다.
// 이 함수는 Core Web Vitals와 같은 성능 지표를 측정하고 보고하는 데 사용됩니다.
// 결과는 콘솔에 로깅되거나 분석 엔드포인트로 전송될 수 있습니다.
reportWebVitals();
