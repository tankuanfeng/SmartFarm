const toast = document.querySelector('#toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelector('#mobileMenu')?.addEventListener('click', () => {
  document.querySelector('#sidebar').classList.toggle('open');
});

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    if (item.classList.contains('logout')) return;
    document.querySelectorAll('.nav-item').forEach((link) => link.classList.remove('active'));
    item.classList.add('active');
    document.querySelector('#sidebar').classList.remove('open');
  });
});

document.querySelector('#notificationBtn')?.addEventListener('click', () => {
  showToast('还有 3 条预警需要关注');
});

document.querySelector('#exportBtn')?.addEventListener('click', () => {
  showToast('报告已生成，正在准备下载');
});

document.querySelector('#rangeSelect')?.addEventListener('click', (event) => {
  const button = event.currentTarget;
  button.firstChild.textContent = button.firstChild.textContent.trim() === '本月' ? '本季度 ' : '本月 ';
  showToast(`已切换至${button.firstChild.textContent.trim()}视图`);
});

const cropSelect = document.querySelector('#cropSelect');
const cropYieldTotal = document.querySelector('#cropYieldTotal');
const cropYieldLabel = document.querySelector('#cropYieldLabel');
const cropDonut = document.querySelector('#cropDonut');
const cropYields = {
  corn: { name: '玉米', total: '2,340' },
  wheat: { name: '小麦', total: '1,560' },
  soybean: { name: '大豆', total: '960' },
};

cropSelect?.addEventListener('change', (event) => {
  const selectedCrop = event.currentTarget.value;
  const crop = cropYields[selectedCrop];

  cropYieldTotal.textContent = crop.total;
  cropYieldLabel.textContent = `吨 · ${crop.name}预计产量`;
  cropDonut.setAttribute('aria-label', `${crop.name}预计产量 ${crop.total} 吨`);

  document.querySelectorAll('.legend-list [data-crop], .donut-segment[data-crop]').forEach((item) => {
    item.classList.toggle('is-selected', item.dataset.crop === selectedCrop);
  });

  showToast(`产量概览已切换为${crop.name}`);
});

document.querySelector('#chartCrop')?.addEventListener('click', (event) => {
  const button = event.currentTarget;
  const current = button.firstChild.textContent.trim();
  const next = current === '玉米' ? '小麦' : current === '小麦' ? '大豆' : '玉米';
  button.firstChild.textContent = `${next} `;
  showToast(`趋势图已切换为${next}`);
});

document.querySelectorAll('.resolve-button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.alert-item');
    item.style.opacity = '0.48';
    button.textContent = '已处理';
    button.disabled = true;
    showToast('预警已标记为已处理');
  });
});

document.querySelector('#addTaskBtn')?.addEventListener('click', () => {
  const table = document.querySelector('#taskTable');
  const row = document.createElement('tr');
  row.innerHTML = '<td><strong>查看西区灌溉管线</strong><small>设备巡检 · 西区地块</small></td><td>李晓峰</td><td>明天 10:00</td><td><span class="status pending">待处理</span></td><td><button class="row-more">•••</button></td>';
  table.prepend(row);
  showToast('已新增一项农场任务');
});

const todayLabel = document.querySelector("#todayLabel");
if (todayLabel) {
  const today = new Intl.DateTimeFormat("zh-CN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
  todayLabel.textContent = today;
}
