/* =============================================
   阿木智能体 — 抖音运营助手 主逻辑
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  // ==================== 滚动定位按钮 ====================
  document.querySelectorAll('[data-scroll]').forEach(function (el) {
    el.addEventListener('click', function () {
      var targetId = this.getAttribute('data-scroll');
      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ==================== 设置弹窗 ====================
  var overlay = document.getElementById('settingsOverlay');
  var btnSettings = document.getElementById('btnSettings');
  var btnCloseSettings = document.getElementById('btnCloseSettings');

  btnSettings.addEventListener('click', function () {
    overlay.classList.add('show');
  });

  btnCloseSettings.addEventListener('click', function () {
    overlay.classList.remove('show');
  });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) {
      overlay.classList.remove('show');
    }
  });

  document.getElementById('btnSaveSettings').addEventListener('click', function () {
    overlay.classList.remove('show');
  });

  // ==================== 风格选择 ====================
  document.querySelectorAll('#styleGroup .style-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#styleGroup .style-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      this.classList.add('active');
    });
  });

  // ==================== 图表初始化 ====================
  drawRadarChart();
  drawBarChart();

  function drawRadarChart() {
    var canvas = document.getElementById('radarChart');
    if (!canvas) return;
    if (canvas._chart) { canvas._chart.destroy(); }

    canvas._chart = new Chart(canvas, {
      type: 'radar',
      data: {
        labels: ['吸引力', '结构清晰度', '关键词覆盖', '情绪感染力', '完播引导'],
        datasets: [{
          label: '得分',
          data: [18, 15, 12, 17, 10],
          backgroundColor: 'rgba(200, 137, 61, 0.10)',
          borderColor: '#C8893D',
          borderWidth: 2,
          pointBackgroundColor: '#C8893D',
          pointRadius: 4
        }, {
          label: '满分',
          data: [25, 20, 20, 20, 15],
          backgroundColor: 'rgba(158, 157, 166, 0.06)',
          borderColor: '#d1d5db',
          borderWidth: 1.5,
          borderDash: [4, 4],
          pointBackgroundColor: '#d1d5db',
          pointRadius: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 25,
            ticks: { stepSize: 5, font: { size: 10 } },
            pointLabels: { font: { size: 11 } }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  function drawBarChart() {
    var canvas = document.getElementById('barChart');
    if (!canvas) return;
    if (canvas._chart) { canvas._chart.destroy(); }

    canvas._chart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['播放量', '点赞', '评论', '转发', '收藏'],
        datasets: [{
          data: [125000, 8500, 1200, 3400, 2100],
          backgroundColor: [
            'rgba(92, 45, 30, 0.75)',
            'rgba(197, 85, 74, 0.65)',
            'rgba(74, 140, 111, 0.65)',
            'rgba(212, 148, 58, 0.65)',
            'rgba(139, 74, 52, 0.65)'
          ],
          borderColor: [
            '#5C2D1E', '#C5554A', '#4A8C6F', '#D4943A', '#8B4A34'
          ],
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { font: { size: 11 } } },
          x: { ticks: { font: { size: 11 } } }
        }
      }
    });
  }

});
