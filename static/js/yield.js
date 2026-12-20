const fieldNames = { east: '东区 · 3 号地块', west: '西区 · 1 号地块', north: '北区 · 2 号地块' };
const cropNames = { corn: '玉米', wheat: '小麦', soy: '大豆' };
const demoForecasts = {
  corn: { total: 486, unit: '8.1', confidence: 87, average: 448, harvest: '10 月下旬' },
  wheat: { total: 372, unit: '6.2', confidence: 83, average: 351, harvest: '7 月上旬' },
  soy: { total: 294, unit: '4.9', confidence: 85, average: 276, harvest: '10 月中旬' },
};

const fieldSelect = document.querySelector('#yieldField');
const cropSelect = document.querySelector('#yieldCrop');
const seasonSelect = document.querySelector('#yieldSeason');
const toast = document.querySelector('#toast');
let toastTimer;

function showYieldToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function updateForecast() {
  const field = fieldNames[fieldSelect.value];
  const crop = cropNames[cropSelect.value];
  const forecast = demoForecasts[cropSelect.value];
  const season = seasonSelect.value;
  const total = season === '2025' ? Math.round(forecast.total * 0.92) : forecast.total;
  const unitYield = (total / 60).toFixed(1);

  document.querySelector('#totalYield').innerHTML = `${total}<span> 吨</span>`;
  document.querySelector('#unitYield').innerHTML = `${unitYield}<span> 吨/公顷</span>`;
  document.querySelector('#confidence').innerHTML = `${forecast.confidence}<span>%</span>`;
  document.querySelector('#harvestDate').textContent = season === '2025' ? '历史记录' : forecast.harvest;
  document.querySelector('#chartContext').textContent = `${field} · ${crop} · ${season} 年`;
  document.querySelector('#detailUnit').textContent = `${unitYield} 吨/公顷`;
  document.querySelector('#detailTotal').textContent = `${total} 吨`;
  document.querySelector('#detailAverage').textContent = `${forecast.average} 吨`;
  document.querySelector('#yieldSummary').innerHTML = `${field.replace(' · ', ' ')}${crop}长势预测已更新，综合历史产量与当前季节条件，预计本季总产量约 <strong>${total} 吨</strong>。预测结果仅供生产安排参考。`;
}

document.querySelector('#runForecast')?.addEventListener('click', () => {
  updateForecast();
  showYieldToast('已根据当前筛选条件更新演示预测');
});

document.querySelectorAll('.yield-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.yield-tab').forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');
    const historyMode = tab.dataset.range === 'history';
    document.querySelector('.yield-forecast-path').style.opacity = historyMode ? '0.52' : '1';
    document.querySelector('.yield-history-path').style.opacity = historyMode ? '1' : '0.72';
    showYieldToast(historyMode ? '已显示历史同期对比' : '已显示本季产量趋势');
  });
});
