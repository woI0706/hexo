'use strict';

const root = '/hexo/';

hexo.extend.filter.register('after_render:html', data => {
  return data
    .replace(/(src|href)=["']\/anzhiyu\//g, `$1="${root}anzhiyu/`)
    .replace(/src=["'](?:\/hexo)?\/anzhiyu\/random\.js["']/g, `src="${root}js/project-random.js"`)
    .replace(/(src|href|data-lazy-src|cf-src)=["']\/img\//g, `$1="${root}img/`)
    .replace(/href=["']\/(categories|tags|archives|link|about)\//g, `href="${root}$1/`)
    .replace(/href=["']\/["']/g, `href="${root}"`)
    .replace(/&quot;\/img\/404\.jpg&quot;/g, `&quot;${root}img/404.jpg&quot;`)
    .replace(/(?<!\/hexo)\/img\/404\.jpg/g, `${root}img/404.jpg`)
    .replace(/\/hexo\/hexo\//g, root);
}, 999);

hexo.extend.filter.register('after_render:js', data => {
  return data
    .replace(/pjax\.loadUrl\('\/'\s*\+\s*posts/g, `pjax.loadUrl('${root}' + posts`)
    .replace(/window\.location\.href='\/'\s*\+\s*posts/g, `window.location.href='${root}' + posts`)
    .replace(/href="\/tags\//g, `href="${root}tags/`)
    .replace(/href="\/categories\//g, `href="${root}categories/`);
}, 999);

hexo.extend.filter.register('after_generate', () => {
  const fs = require('fs');
  const path = require('path');
  const randomPath = path.join(hexo.public_dir, 'anzhiyu', 'random.js');

  if (!fs.existsSync(randomPath)) return;

  const fixed = fs.readFileSync(randomPath, 'utf8')
    .replace(/pjax\.loadUrl\('\/'\s*\+\s*posts/g, `pjax.loadUrl('${root}' + posts`)
    .replace(/window\.location\.href='\/'\s*\+\s*posts/g, `window.location.href='${root}' + posts`);

  fs.writeFileSync(randomPath, fixed);
});
