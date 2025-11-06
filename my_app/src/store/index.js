// /Users/shin-junwoo/슈퍼코딩/코드 설명/News_Search-PROJECT-Discription/my_app/src/store/index.js

// 1. Redux Toolkit에서 'configureStore' 함수를 가져옵니다.
// 이 함수는 Redux 스토어를 생성하고 설정하는 과정을 간소화해줍니다.
// 개발자 도구 연동, 미들웨어 추가 등이 기본적으로 포함되어 있습니다.
import { configureStore } from "@reduxjs/toolkit";

// 2. 'articlesSlice.js' 파일에서 정의하고 export한 리듀서(reducer)를 가져옵니다.
// 리듀서는 액션(action)에 따라 상태(state)를 어떻게 변경할지 정의하는 함수입니다.
import articlesReducer from "../features/articles/articlesSlice";

// 3. configureStore 함수를 호출하여 Redux 스토어를 생성합니다.
const store = configureStore({
  // 4. 'reducer' 속성에 스토어에서 사용할 리듀서들을 객체 형태로 등록합니다.
  // 이 앱의 전체 상태(state)는 이 리듀서 객체의 구조를 따라갑니다.
  reducer: {
    // 5. 'articles'라는 이름의 상태 조각(slice)을 'articlesReducer'가 관리하도록 설정합니다.
    // 이제 컴포넌트에서 useSelector((state) => state.articles) 와 같은 형태로
    // 'articles' 상태에 접근할 수 있습니다.
    articles: articlesReducer,
  },
});

// 6. 생성된 스토어를 다른 파일(주로 src/index.js)에서 사용할 수 있도록 내보냅니다.
// 이 스토어는 React 앱 전체에 <Provider> 컴포넌트를 통해 주입됩니다.
export default store;
