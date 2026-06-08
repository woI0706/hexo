var posts=["posts/bright-life-log/","posts/github-pages-deploy-notes/","posts/glassmorphism-navigation/","posts/hello-anzhiyu/","posts/writing-with-cards/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };