(() => {
  const solution = document.getElementById('solution');
  const label = solution.querySelector('summary');
  const board = document.querySelector('.board');
  const paths = [...board.querySelectorAll('.moon g path')];
  const targets = board.querySelector('.targets');
  const blues = [...targets.querySelectorAll('.good')];
  const score = document.getElementById('score');
  const reset = board.querySelector('.reset');
  const question = board.querySelector('.unknown');
  let reds = 0;

  function start() {
    reds = 0;
    for (const dot of targets.children) dot.hidden = false;
    for (const path of paths) path.classList.remove('drawn');
    targets.hidden = false;
    question.hidden = false;
    reset.hidden = true;
    score.textContent = '0 of ' + blues.length + ' blue dots';
    label.textContent = 'Reveal the answer';
  }

  function reveal() {
    question.hidden = targets.hidden = true;
    reset.hidden = false;
    reset.textContent = 'Play again';
    label.textContent = 'Hide the answer';
    const complete = blues.every(dot => dot.hidden);
    score.textContent = complete && !reds ? 'Flawless! It’s the Moon.' : 'It’s the Moon!';
  }

  targets.addEventListener('click', event => {
    const dot = event.target.closest('button');
    if (!dot || dot.hidden || solution.open) return;
    const keyboard = event.detail === 0;
    dot.hidden = question.hidden = true;
    reset.hidden = false;
    reset.textContent = 'Start again';
    const index = blues.indexOf(dot);
    if (index < 0) reds++;
    else paths[index].classList.add('drawn');
    const remaining = blues.filter(blue => !blue.hidden);
    if (remaining.length === 0) {
      solution.open = true;
      reveal();
    } else {
      score.textContent = index < 0 ? 'Leave red. Keep going!' :
        (blues.length - remaining.length) + ' of ' + blues.length + ' blue dots';
    }
    if (keyboard) (remaining[0] || reset).focus({ preventScroll: true });
  });

  solution.addEventListener('toggle', () => {
    if (solution.open) reveal();
    else start();
  });
  reset.addEventListener('click', event => {
    solution.open = false;
    start();
    if (event.detail === 0) blues[0].focus({ preventScroll: true });
  });

  board.querySelector('.progress').hidden = false;
  if (solution.open) reveal();
  else start();
})();
