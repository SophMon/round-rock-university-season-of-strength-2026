// Minimal JS to support the UI interactions used in the HTML
function submitName(){
  const input = document.getElementById('name-input');
  if(!input) return;
  const name = input.value.trim();
  if(!name) return showToast('Please enter a name');
  localStorage.setItem('sos_name', name);
  document.getElementById('greeting-name').textContent = name;
  document.getElementById('name-screen').style.display = 'none';
}
function resetName(){
  document.getElementById('name-screen').style.display = 'block';
}
function switchTab(tab, liftIndex){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  const el = document.getElementById('tab-'+tab);
  if(el) el.classList.add('active');
  if(typeof liftIndex==='number'){
    // open specific lift
    toggleLift(liftIndex);
  }
}
function toggleLift(i){
  const body = document.getElementById('lift-body-'+i);
  const chevron = document.getElementById('chevron-'+i);
  if(!body) return;
  const expanded = body.style.display !== 'block';
  body.style.display = expanded ? 'block' : 'none';
  if(chevron) chevron.textContent = expanded ? '▲' : '▼';
}
function showToast(msg){
  alert(msg);
}
function updateWeightLabel(){
  const sel = document.getElementById('calc-movement');
  const label = document.getElementById('weight-label');
  if(!sel||!label) return;
  label.textContent = sel.value==='row' ? 'Weight — each arm (lbs)' : 'Weight — each dumbbell (lbs)';
}
function calculateScore(){
  const move = document.getElementById('calc-movement').value;
  const weight = parseFloat(document.getElementById('calc-weight').value)||0;
  const reps = parseInt(document.getElementById('calc-reps').value)||0;
  let totalWeight = weight;
  if(move==='chest') totalWeight = weight*2;
  const score = Math.round(totalWeight*reps);
  document.getElementById('result-score-num').textContent = score;
  document.getElementById('result-movement').textContent = move;
  document.getElementById('result-math').textContent = `${totalWeight} × ${reps} = ${score}`;
  document.getElementById('calc-result').style.display = 'block';
}
function saveScore(){
  showToast('Score saved (demo)');
}
function clearScores(){
  if(confirm('Clear best scores?')) showToast('Cleared (demo)');
}
function clearHistory(){
  if(confirm('Clear history?')) showToast('Cleared history (demo)');
}
// On load
window.addEventListener('DOMContentLoaded', ()=>{
  const name = localStorage.getItem('sos_name');
  if(name) document.getElementById('greeting-name').textContent = name;
  else document.getElementById('name-screen').style.display = 'block';
});
