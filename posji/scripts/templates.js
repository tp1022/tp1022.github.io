const { WX1, WX2 } = require('./content-pool');

const ARCHETYPES = [
  'magazine', 'premium', 'minimal', 'dashboard', 'story',
  'compare', 'visual', 'timeline', 'sidebar', 'wave',
];

const THEMES = [
  'theme-ocean', 'theme-forest', 'theme-sunset', 'theme-royal',
  'theme-crimson', 'theme-mint', 'theme-gold', 'theme-slate',
  'theme-rose', 'theme-indigo', 'theme-carbon', 'theme-sky',
];

function pageShell(opts) {
  const { title, desc, keywords, canonical, depth, bizName, area, theme, archetype, rp, body, extraClass = '' } = opts;
  const bodyClass = [theme, `tpl-${archetype}`, extraClass].filter(Boolean).join(' ');
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="keywords" content="${keywords}">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="${rp}favicon.ico" type="image/x-icon">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <link rel="stylesheet" href="${rp}style/main.css">
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: bizName,
    description: desc,
    areaServed: area,
    telephone: WX1,
  })}</script>
</head>
<body class="${bodyClass}">
${body}
<script src="${rp}style/float-wx.js"></script>
</body>
</html>`;
}

function header(rp, variant) {
  const styles = ['', 'header-dark', 'header-minimal', 'header-accent'];
  const cls = styles[variant % styles.length];
  return `<header class="site-header ${cls}">
  <div class="header-inner">
    <a class="logo" href="${rp}index.html"><span class="logo-mark">POS</span>机办理</a>
    <nav class="header-nav"><a href="${rp}index.html">首页</a><a href="#contact">咨询</a></nav>
    <a class="header-wx" href="#contact">微信 ${WX1}</a>
  </div>
</header>`;
}

function friendLinksBlock() {
  return `<nav class="friend-links" aria-label="友情链接">
  <p class="friend-links-title">友情链接</p>
  <ul class="friend-links-list">
    <li><a href="https://www.sharedbk.com" target="_blank" rel="noopener noreferrer" title="共享博客">共享博客</a></li>
    <li><a href="https://www.pjxi.com" target="_blank" rel="noopener noreferrer" title="POS办理">POS办理</a></li>
  </ul>
</nav>`;
}

function footer(rp, city, provinceName, provinceSlug) {
  return `<footer class="site-footer">
  <div class="container footer-inner">
    ${friendLinksBlock()}
    <div class="footer-links">
      <a href="${rp}index.html">全国首页</a>
      <a href="${rp}${provinceSlug}/index.html">${provinceName}</a>
    </div>
    <p>${city}POS机 · 乐刷/星驿付/拉卡拉 · 0.6% · 微信${WX1}</p>
    <p class="footer-copy">© ${new Date().getFullYear()} POS机办理资讯</p>
  </div>
</footer>`;
}

function breadcrumb(rp, provinceName, provinceSlug, city) {
  return `<nav class="breadcrumb" aria-label="面包屑"><a href="${rp}index.html">POS机办理</a><span>/</span><a href="${rp}${provinceSlug}/index.html">${provinceName}</a><span>/</span><em>${city}</em></nav>`;
}

function contactBlock(city, title, style = '') {
  return `<section class="contact-section ${style}" id="contact">
  <div class="container">
    <div class="contact-panel">
      <div class="contact-text">
        <h2>${title}</h2>
        <p>添加微信备注「<strong>${city}POS机</strong>」，免费领取POS机，${city}本地一对一指导开通。</p>
        <div class="wx-btns">
          <span class="wx-chip">微信 ${WX1}</span>
          <span class="wx-chip alt">微信 ${WX2}</span>
        </div>
      </div>
      <div class="contact-qr">
        <img src="https://www.sharedbk.com/wx.png" alt="微信二维码" width="140" height="140">
        <p>扫码添加 · 免费领机</p>
      </div>
    </div>
  </div>
</section>`;
}

function rateStrip(variant) {
  const items = [
    [{ n: '0.6%', l: '刷卡费率' }, { n: '60元', l: '万元手续费' }, { n: 'T+0', l: '刷卡秒到账' }],
    [{ n: '0.6%', l: '标准费率' }, { n: '10000→60', l: '计费示例' }, { n: '秒到', l: '到账模式' }],
    [{ n: '3', l: '大品牌可选' }, { n: '0.6%', l: '透明费率' }, { n: '0', l: '隐形套路' }],
  ][variant % 3];
  return `<div class="rate-strip">${items.map((i) => `<div class="rate-cell"><strong>${i.n}</strong><span>${i.l}</span></div>`).join('')}</div>`;
}

function brandCards(blocks) {
  return blocks.map((b) => `<article class="brand-card"><div class="brand-name">${b.name}</div><p>${b.text}</p><small>${b.detail}</small></article>`).join('');
}

function industryGrid(items, city) {
  return items.map((ind) => `<article class="industry-card"><h3>${ind.name}</h3><p>${ind.desc(city)}</p></article>`).join('');
}

function faqBlock(faqs, title, seed) {
  const h = seed % 2 ? 'heading-a' : 'heading-b';
  return `<section class="faq-section"><div class="container"><h2 class="${h}">${title}</h2><div class="faq-list">${faqs.map((f, i) => `<details class="faq-details" ${i === 0 ? 'open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div></div></section>`;
}

function processBlock(process, city) {
  const steps = process.steps(city);
  return `<section class="process-section"><div class="container"><h2 class="heading-a">${process.title(city)}</h2><ol class="process-track">${steps.map((s, i) => `<li><span class="step-num">${i + 1}</span><span>${s}</span></li>`).join('')}</ol></div></section>`;
}

function buildAdvantageRow(items, city) {
  return `<div class="advantage-row">${items.map((a) => `<div class="adv-item"><span class="adv-icon">${a.icon}</span><strong>${a.title}</strong><p>${typeof a.text === 'function' ? a.text(city) : a.text}</p></div>`).join('')}</div>`;
}

function imageGallery(imgs, rp, city, layout) {
  if (!imgs.length) return '';
  const cls = layout === 'masonry' ? 'gallery-masonry' : layout === 'hero' ? 'gallery-hero' : 'gallery-grid';
  return `<section class="gallery-section"><div class="container"><h2 class="heading-b">${city}POS机实拍</h2><div class="${cls}">${imgs.map((f, i) => `<figure><img src="${rp}img/${f}" alt="${city}POS机${i + 1}" loading="lazy"></figure>`).join('')}</div></div></section>`;
}

function renderCityPage(ctx) {
  const {
    city, provinceName, provinceSlug, rp, seed, content, imgs, archetype,
  } = ctx;
  const c = content;
  const title = `${city}POS机办理_${provinceName}${city}POS机申请_费率0.6%`;
  const keywords = `${city}POS机办理,${city}POS机,${provinceName}POS机,乐刷,星驿付,拉卡拉,POS机0.6`;
  const canonical = `https://tp1022.github.io/posji/${provinceSlug}/${ctx.citySlug}/`;
  const theme = THEMES[seed % THEMES.length];
  const hdr = header(rp, seed);
  const foot = footer(rp, city, provinceName, provinceSlug);
  const bc = breadcrumb(rp, provinceName, provinceSlug, city);
  const contact = contactBlock(city, c.sectionTitles.contact, seed % 2 ? 'contact-dark' : '');

  let main = '';

  switch (archetype) {
    case 'magazine':
      main = `
${hdr}<main>
<section class="hero-magazine"><div class="container hero-grid">
  ${bc}
  <div class="hero-copy"><span class="eyebrow">${provinceName} · ${city}</span><h1>${city}<em>POS机</em>办理</h1><p class="lead">${c.heroIntro}</p><a class="btn btn-main" href="#contact">免费咨询</a></div>
  <div class="hero-aside">${rateStrip(seed)}<blockquote>${c.pullQuote}</blockquote></div>
</div></section>
<section class="section-muted"><div class="container"><h2 class="heading-a">${c.sectionTitles.brand}</h2><div class="brand-grid">${brandCards(c.brandBlocks)}</div></div></section>
<section><div class="container split-2"><div><h2 class="heading-b">${c.sectionTitles.industry}</h2><div class="industry-list">${industryGrid(c.industries, city)}</div></div><div>${processBlock(c.process, city)}</div></div></section>
${seed % 2 === 0 ? imageGallery(imgs.slice(0, 2), rp, city, 'grid') : ''}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
${contact}
</main>${foot}`;
      break;

    case 'premium':
      main = `
${hdr}<main>
<section class="hero-premium"><div class="container">${bc}<h1>${city} POS机办理</h1><p>${c.heroIntro}</p>${rateStrip(seed + 1)}</div></section>
<section class="premium-features"><div class="container">${buildAdvantageRow(c.advantages, city)}</div></section>
<section><div class="container"><h2 class="heading-center">${c.sectionTitles.brand}</h2><div class="brand-grid premium">${brandCards(c.brandBlocks)}</div></div></section>
${processBlock(c.process, city)}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
${imageGallery(imgs.slice(0, 3), rp, city, 'masonry')}
${contact}
</main>${foot}`;
      break;

    case 'minimal':
      main = `
${hdr}<main class="main-minimal">
<div class="container minimal-wrap">${bc}
<h1 class="minimal-title">${city}POS机办理</h1>
<p class="minimal-lead">${c.heroIntro}</p>
<div class="minimal-stats">${rateStrip(seed + 2)}</div>
<p class="minimal-body">${c.heroSub}</p>
<h2>${c.sectionTitles.brand}</h2>
<div class="minimal-brands">${c.brandBlocks.map((b) => `<p><strong>${b.name}</strong> — ${b.detail}</p>`).join('')}</div>
<h2>${c.sectionTitles.industry}</h2>
<ul class="minimal-list">${c.industries.map((i) => `<li><strong>${i.name}</strong>：${i.desc(city)}</li>`).join('')}</ul>
${processBlock(c.process, city)}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
</div>
${contact}
</main>${foot}`;
      break;

    case 'dashboard':
      main = `
${hdr}<main>
<section class="hero-dashboard"><div class="container">${bc}<h1>${city} · POS机办理中心</h1><p>${c.heroSub}</p></div></section>
<div class="metric-bar"><div class="container metric-grid">
  <div class="metric"><span>费率</span><strong>0.6%</strong></div>
  <div class="metric"><span>万元手续费</span><strong>60元</strong></div>
  <div class="metric"><span>到账</span><strong>秒到</strong></div>
  <div class="metric"><span>品牌</span><strong>3+</strong></div>
</div></div>
<section><div class="container dash-grid">
  <div class="dash-panel"><h2>${c.sectionTitles.brand}</h2>${brandCards(c.brandBlocks)}</div>
  <div class="dash-panel accent"><h2>${c.sectionTitles.industry}</h2>${industryGrid(c.industries, city)}</div>
</div></section>
${processBlock(c.process, city)}
${imageGallery(imgs.slice(0, 2), rp, city, 'hero')}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
${contact}
</main>${foot}`;
      break;

    case 'story':
      main = `
${hdr}<main>
<article class="story-article"><div class="container">${bc}
<header class="story-head"><h1>在${city}办POS机，其实没那么复杂</h1><p class="story-deck">${c.heroIntro}</p></header>
<p>${c.heroSub}</p>
<aside class="pull-quote">${c.pullQuote}</aside>
<h2>${c.sectionTitles.brand}</h2>
${c.brandBlocks.map((b) => `<h3>${b.name}适合${city}哪类店？</h3><p>${b.text}</p><p>${b.detail}</p>`).join('')}
<h2>${c.sectionTitles.industry}</h2>
<p>${c.industries.map((i) => i.desc(city)).join(' ')}</p>
${processBlock(c.process, city)}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
</div></article>
${contact}
</main>${foot}`;
      break;

    case 'compare':
      main = `
${hdr}<main>
<section class="hero-compare"><div class="container">${bc}<h1>${city}POS机办理 · 品牌对比</h1><p>${c.heroIntro}</p></div></section>
<section><div class="container">
<table class="compare-table">
  <thead><tr><th>品牌</th><th>特点</th><th>费率</th><th>到账</th></tr></thead>
  <tbody>
  ${c.brandBlocks.map((b) => `<tr><td><strong>${b.name}</strong></td><td>${b.detail}</td><td>0.6%</td><td>秒到账</td></tr>`).join('')}
  </tbody>
</table>
<p class="compare-note">10000元交易手续费60元 · 添加微信 ${WX1} 获取${city}专属方案</p>
</div></section>
<section class="section-muted"><div class="container"><h2>${c.sectionTitles.industry}</h2><div class="industry-grid">${industryGrid(c.industries, city)}</div></div></section>
${processBlock(c.process, city)}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
${imageGallery(imgs.slice(0, 3), rp, city, 'grid')}
${contact}
</main>${foot}`;
      break;

    case 'visual':
      main = `
${hdr}<main>
<section class="hero-visual">${imgs[0] ? `<img class="hero-bg" src="${rp}img/${imgs[0]}" alt="">` : ''}<div class="hero-overlay"><div class="container">${bc}<h1>${city}POS机办理</h1><p>${c.heroIntro}</p><a class="btn btn-main" href="#contact">微信咨询</a></div></div></section>
${rateStrip(seed)}
<section><div class="container"><h2 class="heading-a">${c.sectionTitles.brand}</h2><div class="brand-grid">${brandCards(c.brandBlocks)}</div></div></section>
${imageGallery(imgs, rp, city, 'masonry')}
<section><div class="container">${buildAdvantageRow(c.advantages, city)}</div></section>
${processBlock(c.process, city)}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
${contact}
</main>${foot}`;
      break;

    case 'timeline':
      main = `
${hdr}<main>
<section class="hero-timeline"><div class="container">${bc}<h1>${city}POS机办理</h1><p>${c.heroSub}</p>${rateStrip(seed + 3)}</div></section>
${processBlock(c.process, city)}
<section><div class="container"><h2 class="heading-b">${c.sectionTitles.brand}</h2><div class="brand-timeline">${c.brandBlocks.map((b, i) => `<div class="bt-item"><span class="bt-dot">${i + 1}</span><div><h3>${b.name}</h3><p>${b.detail}</p></div></div>`).join('')}</div></div></section>
<section class="section-muted"><div class="container"><h2>${c.sectionTitles.industry}</h2><div class="tag-cloud">${c.industries.map((i) => `<span class="tag">${i.name}</span>`).join('')}</div><p style="margin-top:16px">${c.industries[0].desc(city)}</p></div></section>
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
${contact}
</main>${foot}`;
      break;

    case 'sidebar':
      main = `
${hdr}<main><div class="layout-sidebar"><div class="sidebar-main">
<section class="hero-sidebar"><div class="container">${bc}<h1>${city}POS机办理指南</h1><p>${c.heroIntro}</p></div></section>
<section><div class="container"><h2>${c.sectionTitles.brand}</h2><div class="brand-grid">${brandCards(c.brandBlocks)}</div></div></section>
<section class="section-muted"><div class="container"><h2>${c.sectionTitles.industry}</h2>${industryGrid(c.industries, city)}</div></section>
${processBlock(c.process, city)}
${faqBlock(c.faqs, c.sectionTitles.faq, seed)}
</div>
<aside class="sidebar-sticky">
  <div class="sidebar-card">${rateStrip(seed)}<h3>微信办理</h3><p>${WX1}</p><p>${WX2}</p><a class="btn btn-main btn-block" href="#contact">立即咨询</a></div>
  ${imgs[0] ? `<img src="${rp}img/${imgs[0]}" alt="${city}POS机" class="sidebar-img">` : ''}
</aside></div>
${contact}
</main>${foot}`;
      break;

    case 'wave':
    default:
      main = `
${hdr}<main>
<section class="hero-wave"><div class="wave-bg"></div><div class="container hero-wave-inner">${bc}<h1>${city}<span>POS机办理</span></h1><p>${c.heroIntro}</p><div class="hero-actions"><a class="btn btn-main" href="#contact">免费领机</a><a class="btn btn-ghost" href="#faq">常见问题</a></div></div></section>
${rateStrip(seed + 4)}
<section><div class="container cards-3">${buildAdvantageRow(c.advantages, city)}</div></section>
<section class="section-muted"><div class="container"><h2 class="heading-center">${c.sectionTitles.brand}</h2><div class="brand-grid">${brandCards(c.brandBlocks)}</div></div></section>
<section><div class="container"><h2>${c.sectionTitles.industry}</h2><div class="industry-grid cols-2">${industryGrid(c.industries, city)}</div></div></section>
${processBlock(c.process, city)}
<section id="faq" class="faq-section"><div class="container"><h2 class="heading-a">${c.sectionTitles.faq}</h2><div class="faq-list">${c.faqs.map((f, i) => `<details class="faq-details" ${i === 0 ? 'open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div></div></section>
${imageGallery(imgs.slice(0, 2), rp, city, 'grid')}
${contact}
</main>${foot}`;
      break;
  }

  return pageShell({
    title,
    desc: c.metaDesc,
    keywords,
    canonical,
    depth: ctx.depth,
    bizName: `${city}POS机办理`,
    area: `${provinceName}${city}`,
    theme,
    archetype,
    rp,
    body: main,
  });
}

module.exports = { ARCHETYPES, THEMES, renderCityPage, header, footer, friendLinksBlock, contactBlock, rateStrip, pageShell };
