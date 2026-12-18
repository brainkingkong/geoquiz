// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에 나오는 값을 그대로 붙여 넣으세요.
// 비워 두면 퀴즈는 동작하지만 순위 기능은 꺼져 있어요.
export const firebaseConfig = {
  apiKey: "AIzaSyAJSfm5eLEnaWoqymbr6c05Xb4alz1h5g8",
  authDomain: "geoquiz-71b1e.firebaseapp.com",
  projectId: "geoquiz-71b1e",
  storageBucket: "geoquiz-71b1e.firebasestorage.app",
  messagingSenderId: "688114768165",
  appId: "1:688114768165:web:5d6dadd05a29037c6b22cc"
};

// 관리자 페이지(admin.html)에 들어올 수 있는 선생님 구글 계정
// firestore.rules 파일의 이메일과 똑같이 적어 주세요.
export const ADMIN_EMAILS = ["pzqmox0923@gmail.com"];
