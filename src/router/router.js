import { createRouter, createWebHistory } from "vue-router";
// TODO: 팀에서 만든 화면으로 변경
// import PostIndex from "../pages/posts/PostIndex.vue";
// import Login from "../pages/auth/Login.vue";
import { useAuthStore } from "../store/useAuthStore.js";

/**
 * 라우트의 접근 권한 정보 생성
 * @param {boolean} requiresAuth 반드시 로그인해야 열 수 있는 화면인지 (true: 로그인 필요)
 * @param {boolean} isGuestOnly 반드시 로그인 하지 않아야 열 수 있는 화면인지 (true: 비로그인 전용)
 * @returns {{requiresAuth: boolean, isGuestOnly: boolean}} meta
 */
const createRouteMeta = (requiresAuth, isGuestOnly) => {
  return {
    requiresAuth,
    isGuestOnly
  }
}

// 라우팅을 정의하는 배열
// TODO: 아래 2개는 예시이므로, 팀의 화면에 맞게 수정하고 추가할 것.
//    - 누구나 접근 가능한 화면: createRouteMeta(false, false)
//    - 로그인이 필요한 화면: createRouteMeta(true, false)
//    - 비로그인 전용 화면: createRouteMeta(false, true)
const routes = [
  // {
  //   path: '/', // 메인 화면 (로그인한 유저가 비로그인 전용 화면에 접근하면 이동하는 곳이므로 삭제하지 말 것)
  //   component: PostIndex, // 해당 경로로 이동할 때 렌더링할 컴포넌트 지정
  //   meta: createRouteMeta(false, false),
  // },
  // {
  //   path: '/login', // 로그인 화면 (경로를 변경하면 아래의 네비게이션 가드와 `myAxios.js`도 함께 변경할 것)
  //   component: Login,
  //   meta: createRouteMeta(false, true),
  // },
];

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 네비게이션 가드 : Vue Router에서 각 네비게이션들에 특정 로직을 실행하고 싶을 때
router.beforeEach(async (to, from, next) => {
  // authStore 가져오기
  const authStore = useAuthStore();

  // AccessToken(인증)이 없을 때 && 토큰 재발급 시도를 한번도 하지 않았을 때 -> 토큰 재발급 요청 시도
  if(!authStore.isLoggedIn && !authStore.isReissued) {
    // 토큰 재발급 처리가 실패해도 오류처리를 하지않고, 비로그인 상태로 후속 처리 진행
    await authStore.reissue();
  }
  
  // 인증이 필요한 페이지인데, 로그인이 안된 경우 -> 로그인 페이지로 이동
  if(to.meta.requiresAuth && !authStore.isLoggedIn) {
    return next({path: '/login'});
  }

  // 게스트만 접근 가능한 페이지인데, 로그인 중인 경우 -> 메인 페이지로 이동
  if(to.meta.isGuestOnly && authStore.isLoggedIn) {
    return next({path: '/'});
  }

  // 나머지는 통과
  next();
});

export default router;
