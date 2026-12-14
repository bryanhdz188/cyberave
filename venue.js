(() => {
  const form = document.querySelector('#demo-form');
  const destination = form.elements.label;
  const output = form.querySelector('output');
  const entries = form.querySelector('#entries');
  const add = form.querySelector('#add');
  const stages = [
    ['bi-cover','#fff824','En el corazón de la megaciudad, pantallas con interferencias y destellos amarillos rodean la pista. Los bajos metálicos y los sintetizadores distorsionados definen el sonido de Cyberave.'],
    ['seed','#99f6dc','Una semilla de la Tierra despierta en otro planeta. Al ritmo de los arpegios, animales robóticos recorren las proyecciones y el terreno se cubre de vegetación luminosa.'],
    ['overdrive','#ff392a','La cabina es el puesto de mando de una máquina al límite. Las turbinas se encienden en rojo al ritmo del schranz. Bombos distorsionados y chirridos metálicos acompañan las secuencias de anime.'],
    ['selecteur','#e6c3ff','El ascensor abre en el piso 99. Sobre las nubes, una bola de disco baña de violeta un speakeasy de la élite. El house melódico acompaña el amanecer artificial.'],
    ['lab','#ffad36','En la sala de máquinas, el público rodea una mesa de sintetizadores, secuenciadores y cajas de ritmos. Los artistas construyen cada patrón en vivo entre proyecciones de brazos robóticos.'],
    ['neo','#ffffff','Bajo la ciudad, un anillo de luz blanca flota sobre la cabina. El humo dibuja los haces de luz entre muros de concreto mientras el pulso del techno atraviesa la pista.']
  ];
  stages.forEach(([art,color,story],i) => {
    const card = document.createElement('article');
    const option = destination.options[i];
    card.style.setProperty('--accent',color);
    card.innerHTML = '<img loading="lazy" alt="" src="assets/'+art+'.png"><div><h3>'+option.value+'</h3><b>'+option.text.split(' · ')[1]+'</b><p>'+story+'</p></div>';
    document.querySelector('#stages').append(card);
  });
  destination.onchange = () => destination.dataset.manual = 'true';
  function numberRows(){
    [...entries.children].forEach((row,i)=>{
      row.querySelector('b').textContent = 'TRACK 0'+(i+1);
      row.querySelector('button').hidden = entries.children.length===1;
    });
    add.hidden = entries.children.length>=5;
  }
  function appendTrack(){
    const row = document.querySelector('#entry').content.firstElementChild.cloneNode(true);
    row.querySelector('button').onclick = () => {row.remove(); numberRows();};
    entries.append(row);
    numberRows();
  }
  appendTrack();
  add.onclick = () => {appendTrack(); entries.lastChild.querySelector('input').focus();};
  form.onsubmit = async event => {
    event.preventDefault();
    const fields = form.querySelector('fieldset');
    if(fields.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    data.tracks = [...entries.children].map(row => ({
      title:row.querySelector('[name=title]').value.trim(),
      link:row.querySelector('[name=link]').value.trim()
    }));
    delete data.title;
    delete data.link;
    fields.disabled = true;
    output.textContent = 'Enviando…';
    try {
      const response = await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      if(response.status===429) return void (output.textContent='Has alcanzado el límite de envíos. Inténtalo en una hora.');
      if(response.status===400) return void (output.textContent='Revisa el nombre, el correo, los títulos y los enlaces HTTPS.');
      if(response.status!==201) throw Error();
      const {id} = await response.json();
      if(!id) throw Error();
      output.textContent = 'Demo recibida para '+data.label+'. Folio: '+id;
      form.reset();
      destination.value = data.label;
      delete destination.dataset.manual;
      entries.replaceChildren();
      appendTrack();
    } catch {
      output.textContent = 'No pudimos confirmar el envío. Conservamos los campos para que puedas volver a intentarlo.';
    } finally {fields.disabled=false;}
  };
})();
