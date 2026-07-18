/* POS机分站 - 悬浮微信二维码 */
(function () {
  var bar = document.createElement('div');
  bar.className = 'wx-float';
  bar.innerHTML =
    '<button type="button" class="wx-float-btn" aria-label="免费领取POS机，添加微信">' +
      '<img src="https://www.sharedbk.com/wx.png" alt="微信二维码" width="56" height="56">' +
      '<span class="wx-float-tip">免费领取POS机<br>扫码添加微信</span>' +
    '</button>' +
    '<div class="wx-float-panel" hidden>' +
      '<img src="https://www.sharedbk.com/wx.png" alt="微信二维码" width="180" height="180">' +
      '<p>扫码添加微信<br><strong>免费领取POS机</strong></p>' +
      '<p class="wx-nums">微信：15129739599<br>微信：344225443</p>' +
    '</div>';

  document.body.appendChild(bar);

  var btn = bar.querySelector('.wx-float-btn');
  var panel = bar.querySelector('.wx-float-panel');

  btn.addEventListener('click', function () {
    panel.hidden = !panel.hidden;
  });

  document.addEventListener('click', function (e) {
    if (!bar.contains(e.target)) panel.hidden = true;
  });
})();

/* 加载全站统计 */
(function () {
  if (document.getElementById('site-la-collect')) return;
  var s = document.createElement('script');
  s.id = 'site-la-collect';
  s.src = 'https://tp1022.github.io/style/la-collect.js';
  (document.head || document.documentElement).appendChild(s);
})();
