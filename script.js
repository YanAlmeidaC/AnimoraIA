const previews = [
  { img: 'assets/preview-5.png', page: 5, title: 'Roteiro e planejamento', description: 'Um método organizado para transformar a ideia em cenas, com falas e estrutura pronta para adaptar.' },
  { img: 'assets/preview-9.png', page: 9, title: 'Imagens com continuidade', description: 'Como orientar a IA a manter personagens, proporções e aparência ao longo dos episódios.' },
  { img: 'assets/preview-13.png', page: 13, title: 'Vozes e dublagem', description: 'Aprenda a organizar os diálogos e escolher entre caminhos econômicos e soluções mais profissionais.' },
  { img: 'assets/preview-17.png', page: 17, title: 'Erros e correções', description: 'Problemas comuns de geração e formas práticas de ajustar o processo sem recomeçar tudo.' },
  { img: 'assets/preview-21.png', page: 21, title: 'Checklist final', description: 'Use verificações práticas para conferir a sua produção antes da publicação.' }
];
let active = 0;
const img = document.querySelector('#previewImage');
const title = document.querySelector('#previewTitle');
const desc = document.querySelector('#previewDescription');
const counter = document.querySelector('#previewCounter');
const dots = document.querySelector('#previewDots');
previews.forEach((p, i) => {
 const btn = document.createElement('button');
 btn.type = 'button';
 btn.setAttribute('aria-label', `Mostrar prévia da página ${p.page}`);
 btn.addEventListener('click', () => changePreview(i));
 dots.appendChild(btn);
});
function changePreview(index) {
 active = (index + previews.length) % previews.length;
 const p = previews[active];
 img.src = p.img; img.alt = `Prévia real da página ${p.page} do e-book Animora.IA`;
 title.textContent = p.title; desc.textContent = p.description;
 counter.textContent = `${String(active+1).padStart(2,'0')} / ${String(previews.length).padStart(2,'0')}`;
 [...dots.children].forEach((el, i) => { el.classList.toggle('active', i===active); el.setAttribute('aria-pressed',String(i===active)); });
}
changePreview(0);
document.querySelector('#prevPrev').addEventListener('click',()=>changePreview(active-1));
document.querySelector('#prevNext').addEventListener('click',()=>changePreview(active+1));
document.querySelector('#year').textContent=new Date().getFullYear();
const dialog = document.querySelector('#checkoutDialog');
document.querySelectorAll('[data-checkout]').forEach(btn=>btn.addEventListener('click',()=>{
 const url = window.ANIMORA_CONFIG?.checkoutUrl?.trim();
 if (url && /^https:\/\//i.test(url)) { window.location.href=url; }
 else { dialog.showModal(); }
}));
document.querySelector('#closeDialog').addEventListener('click',()=>dialog.close());
document.querySelector('#modalOk').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

const copyPrompt = document.querySelector('#copyPrompt');
if (copyPrompt) copyPrompt.addEventListener('click', async () => {
  const content = document.querySelector('#promptText').innerText;
  const msg = document.querySelector('#copyFeedback');
  try { await navigator.clipboard.writeText(content); msg.textContent='Exemplo copiado!'; }
  catch (e) { msg.textContent='Selecione o exemplo e copie manualmente.'; }
});
