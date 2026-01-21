const sq = document.getElementById('square');
const rIn = document.getElementById('r');
const gIn = document.getElementById('g');
const bIn = document.getElementById('b');
const btn = document.getElementById('apply');

function clampInput(el) {
    el.addEventListener('input', () => {
        let v = el.value.replace(/\D/g, '');
        if (v !== '') {
            v = Math.max(0, Math.min(255, +v));
        }       
        el.value = v;
    });
}
clampInput(rIn);
clampInput(gIn);
clampInput(bIn);

btn.addEventListener('click', () => {
    const r = +rIn.value || 0;
    const g = +gIn.value || 0;
    const b = +bIn.value || 0;
    sq.style.backgroundColor = `rgb(${r},${g},${b})`;
});