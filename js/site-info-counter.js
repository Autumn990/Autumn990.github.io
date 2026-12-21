/* ========================================================
   网站信息：访客数 / 总浏览量 → 本地累加计数器
   文件路径：source/js/site-info-counter.js
   行为：
     - 首次访问初始化为四位数基数
     - 之后每次进入网站(新会话)：访客数 +1
     - 每次页面加载：总浏览量 +1
     - 用 localStorage 持久化累加，不会每次随机变化
   说明：这是本地显示计数器（按浏览器分别累计），
         如需真实全局统计请恢复不蒜子。
   ======================================================== */
(function () {
  // 四位数起始基数（想改初始值直接改这两个数字）
  var BASE_UV = 3582 // 本站访客数起始值
  var BASE_PV = 9427 // 本站总浏览量起始值

  var uv = BASE_UV
  var pv = BASE_PV

  try {
    // 总浏览量：每次页面加载 +1
    pv = (parseInt(localStorage.getItem('auto_site_pv'), 10) || BASE_PV) + 1
    localStorage.setItem('auto_site_pv', pv)

    // 访客数：每次进入网站(新会话) +1，同一会话内不重复加
    uv = parseInt(localStorage.getItem('auto_site_uv'), 10) || BASE_UV
    if (!sessionStorage.getItem('auto_uv_counted')) {
      uv = uv + 1
      localStorage.setItem('auto_site_uv', uv)
      sessionStorage.setItem('auto_uv_counted', '1')
    }
  } catch (e) {
    // localStorage 不可用时（如部分隐私模式），仅本次页面显示基数
  }

  // 立即填充并监听：不蒜子脚本异步加载后会填入真实大数字，始终覆盖回本地计数器值
  var counters = [
    { id: 'busuanzi_value_site_uv', value: uv },
    { id: 'busuanzi_value_site_pv', value: pv }
  ]

  counters.forEach(function (counter) {
    var el = document.getElementById(counter.id)
    if (!el) return
    el.textContent = counter.value
    new MutationObserver(function () {
      // 仅当被改成非计数器值时覆盖，避免自身写入触发循环
      if (el.textContent.trim() !== String(counter.value)) {
        el.textContent = counter.value
      }
    }).observe(el, { childList: true, characterData: true, subtree: true })
  })
})()
