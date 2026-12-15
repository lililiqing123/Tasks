// =========================================================
//  Geek 招新页 · 最简版
//  只做两件事：问答展开 / 收起、复制邮箱
// =========================================================

// ---------- 1. 问答：点问题展开或收起答案 ----------
// 拿到所有 class="qa-q" 的按钮
var questions = document.querySelectorAll(".qa-q");

// 给每个按钮绑点击事件
for (var i = 0; i < questions.length; i++) {
  questions[i].onclick = function () {
    // this 就是被点的那个按钮
    // nextElementSibling 是它后面的兄弟元素，也就是答案 <p class="qa-a">
    var answer = this.nextElementSibling;

    // 有 show 就去掉，没有就加上（切换显示/隐藏）
    answer.classList.toggle("show");
  };
}

// ---------- 2. 复制邮箱到剪贴板 ----------
var mailBtn = document.getElementById("mailBtn");

mailBtn.onclick = function () {
  var email = "newthread_geek@outlook.com";

  // 临时造一个输入框，选中里面的文字，执行复制，再删掉
  var input = document.createElement("input");
  input.value = email;
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);

  // 最简单的结果提示（正式项目里一般做成页面上的小提示条）
  alert("邮箱已复制：" + email);
};
