/* 51.la 站点统计 - 全站公共脚本 */
(function () {
  if (window.__LA_COLLECT_LOADED__) return;
  window.__LA_COLLECT_LOADED__ = true;

  var s = document.createElement('script');
  s.charset = 'UTF-8';
  s.id = 'LA_COLLECT';
  s.src = 'https://sdk.51.la/js-sdk-pro.min.js';
  s.onload = function () {
    if (typeof LA !== 'undefined' && LA.init) {
      LA.init({
        id: 'LG9Mzq7t26E8DVfM',
        ck: 'LG9Mzq7t26E8DVfM',
        autoTrack: true,
        hashMode: true
      });
    }
  };
  (document.head || document.documentElement).appendChild(s);
})();
