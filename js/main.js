const btn = document.getElementById('btnClick');
const tip = document.getElementById('tipText');

let count = 0;

btn.addEventListener('click', () => {
  count++;
  tip.textContent = `你点击了 ${count} 次！网站正常运行 🎉`;
});

console.log('JS 加载成功！');