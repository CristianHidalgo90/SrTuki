(() => {
  const path = location.pathname.replace(/\/$/, '/index.html');
  document.querySelectorAll('.rd-nav a').forEach(a => {
    if (new URL(a.href).pathname.replace(/\/$/, '/index.html') === path) a.setAttribute('aria-current', 'page');
  });
  const target = document.getElementById('rd-stats-values');
  if (target) fetch('datos/indice-meta.json').then(r => {if(!r.ok) throw Error(r.status);return r.json();}).then(({stats}) => {
    target.className='rd-stats-values';
    for(const [key,label] of [['total_juegos','Juegos'],['total_consolas','Consolas'],['terminados','Terminados']]) {
      const item=document.createElement('div');item.className='rd-stat';
      const n=document.createElement('strong');n.textContent=stats[key];
      const caption=document.createElement('span');caption.textContent=label;
      item.append(n,caption);target.append(item);
    }
  }).catch(()=>{target.textContent='Explora mi colección en el índice.';});
  const data=document.getElementById('console-data');
  if(data) {
    const slides=JSON.parse(data.textContent), buttons=[...document.querySelectorAll('[data-slide]')];
    const stage=document.getElementById('console-stage'),image=document.getElementById('console-stage-image'),link=document.getElementById('console-stage-link');
    let currentIndex = 0;
    let advanceTimer;

    function restartAdvance() {
      clearTimeout(advanceTimer);
      if (slides.length > 1) {
        advanceTimer = setTimeout(() => select((currentIndex + 1) % slides.length), 5000);
      }
    }

    function select(index, focus=false) {
      currentIndex = index;
      const slide=slides[index];
      buttons.forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;});
      image.src=slide.image;image.alt=slide.title;stage.dataset.kind=slide.kind;
      stage.setAttribute('aria-labelledby',buttons[index].id);
      document.getElementById('console-stage-label').textContent=slide.label;
      document.getElementById('console-stage-title').textContent=slide.title;
      const description=document.getElementById('console-stage-description');
      description.textContent=slide.text;
      description.hidden=!slide.text;
      document.getElementById('console-current').textContent=String(index+1).padStart(2,'0');
      link.textContent=slide.action;link.href=slide.url;
      if(new URL(link.href).origin!==location.origin) {link.target='_blank';link.rel='noopener noreferrer';}else{link.removeAttribute('target');link.removeAttribute('rel');}
      if(focus) {buttons[index].focus({preventScroll:true});buttons[index].scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});}
      restartAdvance();
    }
    buttons.forEach((button,i)=>{
      button.dataset.kind=slides[i].kind;
      button.addEventListener('click',()=>select(i));
      button.addEventListener('keydown',e=>{
        let next;
        if(e.key==='ArrowRight')next=(i+1)%buttons.length;
        if(e.key==='ArrowLeft')next=(i+buttons.length-1)%buttons.length;
        if(e.key==='Home')next=0;
        if(e.key==='End')next=buttons.length-1;
        if(next!==undefined){e.preventDefault();select(next,true);}
      });
    });
    restartAdvance();
  }
})();
