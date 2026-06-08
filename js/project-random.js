'use strict';

var posts = [
  'posts/bright-life-log/',
  'posts/github-pages-deploy-notes/',
  'posts/glassmorphism-navigation/',
  'posts/hello-anzhiyu/',
  'posts/writing-with-cards/'
];

function toRandomPost() {
  var target = '/hexo/' + posts[Math.floor(Math.random() * posts.length)];

  if (window.pjax && typeof window.pjax.loadUrl === 'function') {
    window.pjax.loadUrl(target);
    return;
  }

  window.location.href = target;
}
