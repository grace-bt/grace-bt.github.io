// ログイン確認 — mockN.html の <head> で最初に読み込む
// index.html がログイン成功時に sessionStorage へ残す印（loggedIn）を確かめる。
(function () {
  'use strict';

  function isLoggedIn() {
    try {
      return sessionStorage.getItem('loggedIn') === 'true';
    } catch (e) {
      return false;
    }
  }

  function guard() {
    if (!isLoggedIn()) {
      // 画面がちらっと見えないよう隠してから、ログインページへ戻す（履歴に残さない）
      document.documentElement.style.visibility = 'hidden';
      location.replace('../index.html');
    }
  }

  guard();

  // 「戻る」でキャッシュから復元されたときも確認する（ログアウト後に戻られた場合など）
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      guard();
    }
  });
})();
