/* =====================================================================
   script.js —— 网页的"动作"都写在这里
   ---------------------------------------------------------------------
   先认三样东西，你就能看懂全部代码：

   1) document      = "整个网页"，所有查找都从它开始
   2) document.querySelector("选择器")
        = 在网页里找到一个元素，写法和 CSS 选择器一样：
          "#navToggle" 找 id 是 navToggle 的元素
          ".navbar"    找 class 里带 navbar 的元素
   3) 元素.addEventListener("事件名", 函数)
        = 给元素挂上"监听器"：当某个事件发生（点击、滚动…），
          就执行后面那个函数。函数就是"要做的事"。

   本文件只做两件事：
   ① 手机上点汉堡按钮，展开 / 收起导航菜单
   ② 页面往下滚动时，给导航栏加一层背景，避免文字和内容叠在一起看不清
   （末尾还多送了一行"年份自动更新"，属于附赠，不影响前面两个交互）
   ===================================================================== */


/* =====================================================================
   第 1 步：先把"要用到的元素"找出来存成变量
   —— 变量就是给数据起个名字，之后用名字代替它，不用每次重新找
   —— const 表示"这个名字以后不再重新指向别的元素"（推荐写法）
   —— 注意：这里能找得到，是因为 index.html 里 <script> 放在页面末尾，
      浏览器执行到这里时，上面的按钮早就加载好了。如果把手写 <script>
      放到了 <head> 里，就会找不到元素而报错，这是新手最常见的坑。
   ===================================================================== */

const navbar   = document.getElementById("navbar");    // 顶部导航栏整体
const navToggle = document.getElementById("navToggle"); // 手机上的汉堡按钮（三条横线）
const navLinks  = document.getElementById("navLinks");  // 导航链接那一块（手机上会被收起）


/* =====================================================================
   交互 ①：移动端导航展开 / 收起
   —— 思路很简单：点一下按钮，
        - 给按钮加/去掉 is-active 类（CSS 里让它变成叉号）
        - 给链接块加/去掉 is-open 类（CSS 里让它显示出来）
     "加类 / 去类"比直接改颜色、改位置要好得多：
     因为样式规则全在 CSS 里，JS 只负责"开关"，职责清楚，也好维护。
   ===================================================================== */

// toggle 这个单词的意思就是"来回切换"
function toggleMobileMenu() {
  // classList.toggle("类名") ：
  //   元素本来没这个类 → 加上，返回 true
  //   元素本来有这个类 → 去掉，返回 false
  // 所以下面两行就能实现"点一下展开、再点一下收起"
  navToggle.classList.toggle("is-active");
  navLinks.classList.toggle("is-open");
}

navToggle.addEventListener("click", toggleMobileMenu);
// 给按钮挂上"点击"监听：被点击时执行 toggleMobileMenu 这个函数。

// 额外照顾一下体验：手机上菜单展开着，用户点某个链接跳走后，菜单应该自动收起
navLinks.addEventListener("click", function (event) {
  // event 是"本次事件的信息"。event.target 是真正被点到的那一层元素。
  // closest("a") 表示：从被点的元素开始往上找，找到最近的 a 标签就返回它（找不到返回 null）
  const clickedLink = event.target.closest("a");

  if (clickedLink) {
    // 说明点到的是导航里的某个链接，那就把菜单收起来
    navToggle.classList.remove("is-active");
    navLinks.classList.remove("is-open");
  }
});


/* =====================================================================
   交互 ②：滚动时导航栏变色
   —— 思路：浏览器只要页面滚动，就会触发 window 的 "scroll" 事件。
     我们在每次滚动时判断一下"现在滚了多远"，再决定加不加 is-scrolled 类。
   ===================================================================== */

function updateNavbarOnScroll() {
  // window.scrollY 就是"页面当前已经向下滚动了多少像素"
  if (window.scrollY > 40) {
    // 滚过 40 像素，说明已经离开首屏顶部 → 加上背景类
    navbar.classList.add("is-scrolled");
  } else {
    navbar.classList.remove("is-scrolled");
    // 滚回顶部 → 去掉类，恢复透明明亮的样子
  }
}

window.addEventListener("scroll", updateNavbarOnScroll);
// 页面每次滚动都会调用上面这个函数。

window.addEventListener("load", updateNavbarOnScroll);
// 再加一次"load"（页面加载完成）时的检查：
// 因为浏览器刷新页面时会记住滚动位置，可能一打开就已经滚动了一段，
// 不检查一下的话导航栏初始状态就不对。


/* =====================================================================
   附赠：把页脚年份自动改成当前年份
   —— 好处是以后不用每年手动去改 index.html 里的年份
   ===================================================================== */

document.getElementById("year").textContent = new Date().getFullYear();
// new Date() 拿到当前时间，.getFullYear() 取出年份（比如 2026）
// .textContent = ... 就是把元素里的文字替换成这个年份