  const form = document.getElementById('recForm');
  const list = document.getElementById('recList');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('closeDlg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('recName').value.trim();
    const text = document.getElementById('recText').value.trim();
    if (!name || !text) return;

    // TASK 7: append to the existing list (textContent avoids injecting HTML)
    const item = document.createElement('blockquote');
    item.className = 'rec';
    const p = document.createElement('p');
    p.textContent = '\u201C' + text + '\u201D';
    const by = document.createElement('div');
    by.className = 'by';
    by.textContent = name;
    item.append(p, by);
    list.appendChild(item);

    form.reset();

    // TASK 9: confirmation pop-up
    overlay.classList.add('open');
    closeBtn.focus();
  });

  closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.classList.remove('open'); });

  // Project details pop-up
  const projects = [
    { title: 'Student Grade Manager', tools: 'C++ | arrays, functions, file handling',
      about: 'A console program where you enter student names and marks. It calculates each average and grade, saves the records to a file and prints a result list sorted from highest to lowest.',
      learned: 'How to break a program into functions, read and write files, and sort data with my own logic.' },
    { title: 'Quiz Game', tools: 'Python | lists, dictionaries, loops',
      about: 'A multiple-choice quiz that asks questions one at a time, keeps a running score and shows a result summary at the end.',
      learned: 'How to store questions in dictionaries, loop through them, and validate user input so the game never crashes.' },
    { title: 'Daily To-Do List', tools: 'HTML | CSS | JavaScript',
      about: 'A responsive web page where you can add tasks, tick them off and delete them. The list updates instantly without reloading the page.',
      learned: 'How to handle DOM events in JavaScript, create elements dynamically, and make a layout work on phones and desktops.' }
  ];
  const projOverlay = document.getElementById('projOverlay');
  const closeProj = document.getElementById('closeProj');
  document.querySelectorAll('.proj-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const p = projects[Number(btn.dataset.project)];
      document.getElementById('projTitle').textContent = p.title;
      document.getElementById('projTools').textContent = p.tools;
      document.getElementById('projAbout').textContent = p.about;
      document.getElementById('projLearned').textContent = p.learned;
      projOverlay.classList.add('open');
      closeProj.focus();
    });
  });
  closeProj.addEventListener('click', () => projOverlay.classList.remove('open'));
  projOverlay.addEventListener('click', (e) => { if (e.target === projOverlay) projOverlay.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') projOverlay.classList.remove('open'); });
