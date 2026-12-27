/* =====================================================================
   AYUDAS PARA ESCRIBIR TEMAS  ·  se carga antes que el tema (juego.html)
   Todo va dentro de AY para no chocar con nombres de los temas.
   Se usan con el tipo «spot» y «...»:  {t:'spot', q:'…', ...AY.frase('…')}
   ===================================================================== */
const AY = (() => {
  const e = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  return {
    /* Frase con palabras para tocar. Las correctas, entre asteriscos:
       AY.frase('El gato *negro* duerme en el sofá *azul*.') */
    frase(texto){
      const a = []; let k = 0;
      const html = texto.trim().split(/\s+/).map(tok => {
        const m = tok.match(/^([¿¡«("]*)(\*?)([^*]+?)(\*?)([.,;:!?»)"…]*)$/);
        if (!m) return e(tok);
        const [, pre, s1, w, s2, post] = m, id = 'w' + (k++);
        if (s1 && s2) a.push(id);
        return `${e(pre)}<span data-z="${id}" aria-label="${e(w)}">${e(w)}</span>${e(post)}`;
      }).join(' ');
      return {svg:`<p class="frase">${html}</p>`, a};
    },
    /* Huecos entre palabras para poner un signo. Donde va el signo se pone | al final de la palabra:
       AY.huecos('Compré pan| leche y huevos.')   ·   AY.huecos('Llegan el jueves| será un gran día.', ';') */
    huecos(texto, signo = ','){
      const a = [], ws = texto.trim().split(/\s+/); let html = '';
      ws.forEach((w, i) => {
        const marca = w.endsWith('|'), pal = marca ? w.slice(0, -1) : w;
        html += e(pal);
        if (i < ws.length - 1){ const id = 'g' + i; if (marca) a.push(id);
          html += `<span class="gap" data-z="${id}" data-s="${e(signo)}" aria-label="después de «${e(pal)}»"></span> `; }
      });
      return {svg:`<p class="frase huecos">${html}</p>`, a};
    },
  };
})();
