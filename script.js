const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const toast=document.getElementById('toast');
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2800)}
document.querySelectorAll('[data-message]').forEach(button=>button.addEventListener('click',()=>showToast(button.dataset.message)));
const answers=[...document.querySelectorAll('.answer')];
const feedback=document.getElementById('quizFeedback');
answers.forEach(button=>button.addEventListener('click',()=>{
  answers.forEach(a=>a.disabled=true);
  if(button.dataset.correct){feedback.textContent='أحسنت! إجابة صحيحة، ٧ × ٨ = ٥٦.';feedback.style.color='#16834b';}
  else{feedback.textContent='ليست الإجابة الصحيحة. حاول مرة أخرى بالضغط على إعادة المحاولة.';feedback.style.color='#b34b42';}
}));
document.getElementById('resetQuiz').addEventListener('click',()=>{
  answers.forEach(a=>{a.disabled=false});feedback.textContent='اختر الإجابة الصحيحة.';feedback.style.color='';
});
