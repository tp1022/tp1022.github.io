const fs = require('fs');
const path = require('path');
const { pinyin } = require('pinyin');
const { municipalities, provinces } = require('./cities-data');
const { buildCityContent, WX1, WX2 } = require('./content-pool');
const {
  ARCHETYPES, THEMES, renderCityPage, header, footer, friendLinksBlock, contactBlock, rateStrip, pageShell,
} = require('./templates');

const ROOT = path.join(__dirname, '..');
const IMG_DIR = path.join(ROOT, 'img');

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function citySlug(name, used) {
  const overrides = {
    雄安新区: 'xiongan', 巴彦淖尔市: 'bayannaoer', 巴彦淖尔: 'bayannaoer',
    锡林郭勒盟: 'xilinguole', 锡林郭勒: 'xilinguole', 博尔塔拉蒙古: 'boertala',
    巴音郭楞蒙古: 'bayinguoleng', 克孜勒苏柯尔克孜: 'kezilesu', 伊犁哈萨克: 'yili',
    迁安市: 'qianan', 遵化市: 'zunhua', 宝应县: 'baoying', 武义县: 'wuyi',
    梨树县: 'lishu', 邵阳县: 'shaoyangxian',
  };
  let base = overrides[name];
  if (!base) {
    const clean = name.replace(/(市|县|区|盟|蒙古|柯尔克孜|哈萨克|特别行政区)$/g, '');
    base = pinyin(clean, { style: pinyin.STYLE_NORMAL }).flat().join('').toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  if (!base) base = 'city' + hashStr(name);
  let slug = base;
  let n = 2;
  while (used.has(slug)) { slug = base + n; n++; }
  used.add(slug);
  return slug;
}

function relPrefix(depth) {
  return depth === 0 ? '' : '../'.repeat(depth);
}

function listImages() {
  if (!fs.existsSync(IMG_DIR)) return [];
  return fs.readdirSync(IMG_DIR).filter((f) => /^\d+\.(jpg|jpeg|png)$/i.test(f))
    .sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
}

function renameImages() {
  if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true });
  const all = fs.readdirSync(IMG_DIR).filter((f) => fs.statSync(path.join(IMG_DIR, f)).isFile());
  if (!all.length) return;
  all.forEach((f, i) => {
    fs.renameSync(path.join(IMG_DIR, f), path.join(IMG_DIR, `__tmp_${String(i).padStart(3, '0')}${path.extname(f)}`));
  });
  fs.readdirSync(IMG_DIR).filter((f) => f.startsWith('__tmp_')).sort().forEach((f, i) => {
    const ext = path.extname(f).toLowerCase();
    fs.renameSync(path.join(IMG_DIR, f), path.join(IMG_DIR, `${i + 1}${ext === '.jpeg' ? '.jpg' : ext}`));
  });
}

function pickImages(seed, images, count) {
  const out = [];
  for (let i = 0; i < count; i++) out.push(images[(seed + i * 7) % images.length]);
  return out.filter(Boolean);
}

function generateCityPage(city, provinceName, provinceSlug, citySlugName, depth, images) {
  const seed = hashStr(city + provinceName);
  const content = buildCityContent(city, provinceName, seed);
  const archetype = ARCHETYPES[seed % ARCHETYPES.length];
  const imgs = pickImages(seed, images, 4);
  return renderCityPage({
    city, provinceName, provinceSlug, citySlug: citySlugName, depth,
    rp: relPrefix(depth), seed, content, imgs, archetype,
  });
}

function generateProvincePage(province, cityLinks, depth) {
  const rp = relPrefix(depth);
  const { name, slug } = province;
  const seed = hashStr(name);
  const theme = THEMES[(seed + 2) % THEMES.length];
  const archetype = ARCHETYPES[(seed + 3) % ARCHETYPES.length];
  const title = `${name}POS机办理_${name}各地市POS机申请`;
  const desc = `${name}POS机办理城市导航，各地支持乐刷/星驿付/拉卡拉，费率0.6%、10000元60手续费、刷卡秒到账。微信${WX1}咨询。`;
  const cityGrid = cityLinks.map((c) => `<a href="${c.slug}/index.html">${c.name}</a>`).join('\n        ');

  const body = `${header(rp, seed)}
<main class="tpl-${archetype}">
<section class="hero-root"><div class="container">
  <nav class="breadcrumb"><a href="${rp}index.html">首页</a><span>/</span><em>${name}</em></nav>
  <h1>${name} POS机办理</h1>
  <p>${name}各城市POS机办理专题页，刷卡费率0.6%，万元60元，乐刷·星驿付·拉卡拉可选，添加微信免费领取。</p>
  ${rateStrip(seed)}
</div></section>
<section><div class="container">
  <h2 class="heading-center">${name} · 城市列表</h2>
  <div class="city-grid">${cityGrid}</div>
</div></section>
${contactBlock(name, `${name}POS机咨询`, 'contact-dark')}
</main>
${footer(rp, name, name, slug)}`;

  return pageShell({ title, desc, keywords: `${name}POS机,${name}POS机办理`, canonical: `https://tp1022.github.io/posji/${slug}/`, depth, bizName: `${name}POS机`, area: name, theme, archetype, rp, body });
}

function generateMunicipalityPage(muni, depth) {
  const rp = relPrefix(depth);
  const { name, slug } = muni;
  const seed = hashStr(name + 'muni');
  const content = buildCityContent(name, name, seed);
  const archetype = ARCHETYPES[(seed + 5) % ARCHETYPES.length];
  const theme = THEMES[(seed + 7) % THEMES.length];
  const imgs = pickImages(seed, listImages(), 3);
  return renderCityPage({
    city: name, provinceName: name, provinceSlug: slug, citySlug: slug, depth,
    rp, seed, content, imgs, archetype,
  });
}

function generateRootIndex(allProvinces, allMunicipalities) {
  const provLinks = allProvinces.map((p) => `<a href="${p.slug}/index.html">${p.name}</a>`).join('\n        ');
  const muniLinks = allMunicipalities.map((m) => `<a href="${m.slug}/index.html">${m.name}</a>`).join('\n        ');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>POS机办理_全国城市分站_乐刷星驿付拉卡拉_费率0.6%</title>
  <meta name="description" content="全国POS机办理城市分站，670+城市覆盖。乐刷、星驿付、拉卡拉，费率0.6%，10000元60手续费，刷卡秒到账。微信${WX1}/${WX2}免费领取。">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="https://tp1022.github.io/posji/">
  <link rel="icon" href="favicon.ico" type="image/x-icon">
  <link rel="sitemap" type="application/xml" href="sitemap.xml">
  <link rel="stylesheet" href="style/main.css">
</head>
<body class="theme-ocean">
${header('', 0)}
<main>
<section class="hero-root">
  <div class="container">
    <h1>全国 POS 机办理 · 城市分站</h1>
    <p>覆盖各省市区，每个城市独立专题页。乐刷 / 星驿付 / 拉卡拉，刷卡费率 0.6%，10000 元仅 60 元手续费，T+0 秒到账。选择省份或直辖市，进入本地办理指南。</p>
    ${rateStrip(0)}
    <p style="margin-top:24px"><a class="btn btn-main" href="#contact" style="background:#fff;color:#0369a1!important">微信咨询 ${WX1}</a></p>
  </div>
</section>
<section class="section-muted"><div class="container">
  <h2 class="heading-a">直辖市 · 特别行政区</h2>
  <div class="province-grid">${muniLinks}</div>
</div></section>
<section><div class="container">
  <h2 class="heading-a">省份分站导航</h2>
  <p style="color:var(--text-muted);margin-bottom:20px;font-size:.92rem">共 ${allProvinces.length} 个省级分站，点击进入城市列表</p>
  <div class="province-grid">${provLinks}</div>
</div></section>
${contactBlock('全国', '全国POS机办理咨询')}
</main>
<footer class="site-footer"><div class="container">
  ${friendLinksBlock()}
  <p>乐刷 · 星驿付 · 拉卡拉 · 0.6% 费率 · 微信 ${WX1} / ${WX2}</p>
  <p class="footer-copy">© ${new Date().getFullYear()} POS机办理资讯站</p>
</div></footer>
<script src="style/float-wx.js"></script>
</body>
</html>`;
}

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function main() {
  renameImages();
  const images = listImages();
  const sitemapUrls = ['https://tp1022.github.io/posji/'];
  let cityCount = 0;

  municipalities.forEach((m) => {
    writeFile(path.join(ROOT, m.slug, 'index.html'), generateMunicipalityPage(m, 1));
    sitemapUrls.push(`https://tp1022.github.io/posji/${m.slug}/`);
  });

  provinces.forEach((prov) => {
    const used = new Set();
    const cityLinks = prov.cities.map((cityName) => ({ name: cityName, slug: citySlug(cityName, used) }));
    const provDir = path.join(ROOT, prov.slug);
    writeFile(path.join(provDir, 'index.html'), generateProvincePage(prov, cityLinks, 1));
    sitemapUrls.push(`https://tp1022.github.io/posji/${prov.slug}/`);
    cityLinks.forEach((c) => {
      writeFile(path.join(provDir, c.slug, 'index.html'), generateCityPage(c.name, prov.name, prov.slug, c.slug, 2, images));
      sitemapUrls.push(`https://tp1022.github.io/posji/${prov.slug}/${c.slug}/`);
      cityCount++;
    });
  });

  writeFile(path.join(ROOT, 'index.html'), generateRootIndex(provinces, municipalities));
  writeFile(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq></url>`).join('\n')}\n</urlset>`);
  writeFile(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /posji/\n\nSitemap: https://tp1022.github.io/posji/sitemap.xml\n`);

  console.log('Done:', cityCount, 'cities,', ARCHETYPES.length, 'templates,', THEMES.length, 'themes');
}

main();
