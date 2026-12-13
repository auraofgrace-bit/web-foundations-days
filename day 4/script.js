const charCount = document.querySelector('#char-count');
const wordCount = document.querySelector('#word-count');
const noteText = document.querySelector('#note-text');
const clearBtn = document.querySelector('#clear-btn');
const themeToggle = document.querySelector('#theme-toggle');

function updateCounts() {
  const text = noteText.value;
  charCount.textContent = `${text.length} / 200 characters`;

  const trimmedText = text.trim();
  const words = trimmedText === '' ? 0 : trimmedText.split(/\s+/).length;
  wordCount.textContent = `${words} words`;

  charCount.classList.remove('warning', 'over');
  if (text.length > 200) {
    charCount.classList.add('over');
  } else if (text.length > 180) {
    charCount.classList.add('warning');
  }
}

updateCounts();

noteText.addEventListener('input', () => {
  updateCounts();
  localStorage.setItem('draft', noteText.value);
});

window.addEventListener('load', () => {
  const savedDraft = localStorage.getItem('draft');
  if (savedDraft !== null) {
    noteText.value = savedDraft;
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
  themeToggle.textContent = savedTheme === 'dark' ? 'Light mode' : 'Dark mode';
  updateCounts();
});

clearBtn.addEventListener('click', () => {
  noteText.value = '';
  updateCounts();
  localStorage.removeItem('draft');
});

noteText.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    noteText.value = '';
    updateCounts();
    localStorage.removeItem('draft');
  }
});



themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  const isDarkMode = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  themeToggle.textContent = isDarkMode ? 'Light mode' : 'Dark mode';
});