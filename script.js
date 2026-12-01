// 園田｜サービスサイト — スクロール演出とスマホの相談ボタン
(function () {
  // 見えたらふわっと出す
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // ファーストビューを過ぎたら、下に相談ボタンを出す（最後の相談欄では隠す）
  var sticky = document.querySelector('.sticky-cta');
  var hero = document.querySelector('.hero');
  var cta = document.querySelector('.cta');
  function update() {
    var y = window.scrollY;
    var pastHero = y > hero.offsetHeight * 0.8;
    var atCta = cta.getBoundingClientRect().top < window.innerHeight;
    sticky.classList.toggle('is-show', pastHero && !atCta);
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
