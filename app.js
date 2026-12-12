const timer = document.querySelector('#timer');
const start = document.querySelector('#start');
const reset = document.querySelector('#reset');
const lengths = document.querySelectorAll('.length');
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const progress = document.querySelector('#progress');

let seconds = 25 * 60;
let chosenSeconds = seconds;
let interval;
let tasks = JSON.parse(localStorage.getItem('ders-odak-tasks') || '[]');

function drawTimer() {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  timer.textContent = `${minutes}:${secs}`;
  document.title = `${timer.textContent} · Ders Odak Sayacı`;
}
function stopTimer() { clearInterval(interval); interval = null; start.textContent = 'Başlat'; }
start.addEventListener('click', () => {
  if (interval) return stopTimer();
  start.textContent = 'Duraklat';
  interval = setInterval(() => {
    if (seconds <= 0) { stopTimer(); alert('Tur tamamlandı, kısa bir mola ver!'); return; }
    seconds--; drawTimer();
  }, 1000);
});
reset.addEventListener('click', () => { stopTimer(); seconds = chosenSeconds; drawTimer(); });
lengths.forEach(button => button.addEventListener('click', () => {
  stopTimer(); chosenSeconds = Number(button.dataset.minutes) * 60; seconds = chosenSeconds;
  lengths.forEach(item => item.classList.toggle('active', item === button)); drawTimer();
}));
function saveTasks() { localStorage.setItem('ders-odak-tasks', JSON.stringify(tasks)); }
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const item = document.createElement('li'); item.className = task.done ? 'done' : '';
    item.innerHTML = `<input type="checkbox" ${task.done ? 'checked' : ''} aria-label="${task.text} tamamlandı"><span></span><button class="delete" aria-label="${task.text} görevini sil">Sil</button>`;
    item.querySelector('span').textContent = task.text;
    item.querySelector('input').onchange = () => { tasks[index].done = !tasks[index].done; saveTasks(); renderTasks(); };
    item.querySelector('.delete').onclick = () => { tasks.splice(index, 1); saveTasks(); renderTasks(); };
    taskList.append(item);
  });
  progress.textContent = `${tasks.filter(task => task.done).length} / ${tasks.length}`;
}
taskForm.addEventListener('submit', event => { event.preventDefault(); tasks.unshift({ text: taskInput.value.trim(), done:false }); saveTasks(); taskInput.value = ''; renderTasks(); });
drawTimer(); renderTasks();
