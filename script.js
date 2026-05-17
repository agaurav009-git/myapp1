const form = document.getElementById('add-form');
const result = document.getElementById('result');

form.addEventListener('submit', event => {
  event.preventDefault();

  const a = Number(document.getElementById('a').value);
  const b = Number(document.getElementById('b').value);

  if (!Number.isInteger(a) || a < 0 || !Number.isInteger(b) || b < 0) {
    result.textContent = 'Please enter two natural numbers (0 or positive integers).';
    result.className = 'error';
    return;
  }

  result.textContent = `Sum: ${a + b}`;
  result.className = 'success';
});
