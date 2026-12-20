const fileInput = document.querySelector('#mediaUpload');
const selectedFile = document.querySelector('#selectedFile');
const toast = document.querySelector('#toast');

let barnToastTimer;

function showBarnToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(barnToastTimer);
  barnToastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

document.querySelector('#chooseMedia')?.addEventListener('click', () => fileInput?.click());

fileInput?.addEventListener('change', () => {
  const [file] = fileInput.files;
  selectedFile.textContent = file ? file.name : '尚未选择文件';
  selectedFile.classList.toggle('has-file', Boolean(file));
});

document.querySelector('#analyzeMedia')?.addEventListener('click', () => {
  showBarnToast(fileInput?.files.length ? '分析功能暂未接入，已为你保留所选文件。' : '请先选择一张照片或一个视频文件。');
});
