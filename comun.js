/* =====================================================================
   COMÚN · cuenta del alumno, sincronización y lista de temas
   La usan index.html (portada), juego.html (cada tema) y profe.html.
   ===================================================================== */
(function(){
  const C = window.REP6 || {};
  const SKEY = 'rep6_sesion';                 // {usuario, token}
  const PEND = 'rep6_pendiente';              // temas con cambios sin subir

  const ERR = {
    REGISTRO_CERRADO: 'Ahora mismo no se pueden crear usuarios. Pregunta a tu profe.',
    CODIGO_INCORRECTO: 'El código de clase no es correcto.',
    USUARIO_NO_VALIDO: 'El usuario debe tener de 3 a 20 letras o números, sin espacios ni tildes.',
    PIN_NO_VALIDO: 'El PIN debe tener exactamente 6 números.',
    USUARIO_EXISTE: 'Ese usuario ya existe. Elige otro o entra con tu PIN.',
    DATOS_INCORRECTOS: 'Usuario o PIN incorrectos.',
    BLOQUEADO: 'Demasiados intentos. Espera 15 minutos y vuelve a probar.',
    SESION_CADUCADA: 'Tu sesión ha caducado. Vuelve a entrar.',
    CLAVE_INCORRECTA: 'Clave incorrecta.',
    SIN_CLAVE_PROFE: 'Todavía no hay clave de profesor (se pone desde Supabase).',
    CODIGO_CORTO: 'El código de clase debe tener al menos 4 caracteres.',
    CLAVE_CORTA: 'La clave debe tener al menos 8 caracteres.',
    NO_EXISTE: 'Ese usuario no existe.',
    RED: 'No hay conexión con el servidor. Inténtalo de nuevo en un momento.',
    SIN_CONFIG: 'La web todavía no está conectada al servidor (falta config.js).',
  };
  const configurado = () => /^https?:\/\//.test(C.supabaseUrl || '') && C.supabaseKey && C.supabaseKey !== 'PENDIENTE';

  async function rpc(fn, args){
    if (!configurado()) return {error:'SIN_CONFIG'};
    try {
      const r = await fetch(`${C.supabaseUrl}/rest/v1/rpc/${fn}`, {
        method:'POST',
        headers:{'Content-Type':'application/json', apikey:C.supabaseKey},
        body: JSON.stringify(args || {}), keepalive: true,
      });
      if (!r.ok) return {error:'RED', status:r.status};
      return await r.json();
    } catch(e){ return {error:'RED'}; }
  }
  const msg = r => {
    if (!r || !r.error) return '';
    if (r.error === 'BLOQUEADO' && r.minutos) return `Demasiados intentos. Espera ${r.minutos} min y vuelve a probar.`;
    if (r.error === 'DATOS_INCORRECTOS' && r.quedan != null && r.quedan <= 2) return `Usuario o PIN incorrectos. Te quedan ${r.quedan} intentos.`;
    return ERR[r.error] || 'Algo ha fallado. Inténtalo de nuevo.';
  };

  /* ---------- Sesión ---------- */
  const ls = {
    get(k){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch(e){ return null; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} },
    del(k){ try { localStorage.removeItem(k); } catch(e){} },
  };
  const sesion = () => ls.get(SKEY);
  const limpiaUsuario = u => String(u || '').trim().toLowerCase();

  async function entrar(usuario, pin){
    const r = await rpc('entrar', {p_usuario: limpiaUsuario(usuario), p_pin: String(pin || '')});
    if (r.ok) ls.set(SKEY, {usuario:r.usuario, token:r.token});
    return r;
  }
  async function registrar(usuario, pin, codigo){
    const r = await rpc('registrar', {p_usuario: limpiaUsuario(usuario), p_pin: String(pin || ''), p_codigo: String(codigo || '')});
    if (r.ok) ls.set(SKEY, {usuario:r.usuario, token:r.token});
    return r;
  }
  async function salir(){
    await subirPendientes();
    const s = sesion(); ls.del(SKEY);
    if (s) rpc('salir', {p_token:s.token});
  }

  /* ---------- Progreso ----------
     En el servidor: progreso = { <clave del tema>: {perfil, partidas, t} }
     En el dispositivo: las claves de siempre del juego (<clave>_perfiles, <clave>_partidas),
     con el progreso guardado bajo el nombre de usuario. */
  const mergePerfil = (a, b) => {
    a = Object.assign({xp:0, badges:[], seen:{}, best:{}, done:{}}, a || {});
    b = Object.assign({xp:0, badges:[], seen:{}, best:{}, done:{}}, b || {});
    const seen = {...a.seen};
    Object.entries(b.seen || {}).forEach(([id, s]) => { const x = seen[id]; if (!x || (s.n || 0) > (x.n || 0)) seen[id] = s; });
    const best = {...a.best};
    Object.entries(b.best || {}).forEach(([id, v]) => { if (best[id] == null || v > best[id]) best[id] = v; });
    return {xp:Math.max(a.xp || 0, b.xp || 0), badges:[...new Set([...(a.badges || []), ...(b.badges || [])])], seen, best, done:{...a.done, ...b.done}};
  };
  const mergePartidas = (a, b) => {
    const m = {};
    [...(a || []), ...(b || [])].forEach(g => { if (!g || !g.id) return; const x = m[g.id]; if (!x || (g.updated || '') > (x.updated || '')) m[g.id] = g; });
    return Object.values(m).sort((x, y) => (x.updated || '').localeCompare(y.updated || ''));
  };
  const local = clave => {
    const s = sesion(); if (!s) return null;
    const perfiles = ls.get(clave + '_perfiles') || {}, partidas = ls.get(clave + '_partidas') || [];
    return {perfil: perfiles[s.usuario] || null, partidas: partidas.filter(g => g.name === s.usuario)};
  };
  const escribeLocal = (clave, datos) => {
    const s = sesion(); if (!s) return;
    const perfiles = ls.get(clave + '_perfiles') || {}; perfiles[s.usuario] = datos.perfil; ls.set(clave + '_perfiles', perfiles);
    const otras = (ls.get(clave + '_partidas') || []).filter(g => g.name !== s.usuario);
    ls.set(clave + '_partidas', [...otras, ...datos.partidas].slice(-300));
  };

  /* Al abrir un tema: baja lo del servidor, lo junta con lo del dispositivo y sube el resultado. */
  async function sincronizarTema(clave){
    const s = sesion(); if (!s) return {error:'SESION_CADUCADA'};
    const r = await rpc('cargar', {p_token:s.token});
    if (r.error){ if (r.error === 'SESION_CADUCADA') ls.del(SKEY); return r; }
    const srv = (r.progreso || {})[clave] || {}, loc = local(clave) || {};
    const datos = {perfil: mergePerfil(loc.perfil, srv.perfil), partidas: mergePartidas(loc.partidas, srv.partidas)};
    escribeLocal(clave, datos);
    await subir(clave);
    return {ok:true};
  }

  /* Subida (agrupada): se llama cada vez que el juego guarda algo */
  const timers = {};
  const marcaPendiente = clave => { const p = ls.get(PEND) || {}; p[clave] = 1; ls.set(PEND, p); };
  function programarSubida(clave){
    marcaPendiente(clave);
    clearTimeout(timers[clave]); timers[clave] = setTimeout(() => subir(clave), 4000);
  }
  async function subir(clave){
    clearTimeout(timers[clave]);
    const s = sesion(), d = local(clave); if (!s || !d) return;
    // Para no ocupar demasiado: solo las 40 partidas más recientes de este tema
    const datos = {perfil:d.perfil, partidas:d.partidas.slice(-40), t:new Date().toISOString()};
    const r = await rpc('guardar', {p_token:s.token, p_clave:clave, p_datos:datos});
    const p = ls.get(PEND) || {};
    if (r.ok){ delete p[clave]; ls.set(PEND, p); estadoRed(true); }
    else { p[clave] = 1; ls.set(PEND, p); estadoRed(false, r.error); if (r.error === 'SESION_CADUCADA') ls.del(SKEY); }
    return r;
  }
  async function subirPendientes(){ const p = ls.get(PEND) || {}; for (const k of Object.keys(p)) await subir(k); }

  /* Aviso discreto de "sin conexión" */
  let aviso;
  function estadoRed(ok, error){
    if (!aviso){ aviso = document.createElement('div'); aviso.className = 'netwarn'; aviso.setAttribute('role', 'status'); document.body && document.body.appendChild(aviso); }
    if (ok){ aviso.classList.remove('show'); return; }
    aviso.textContent = error === 'SESION_CADUCADA' ? '⚠️ Sesión caducada: vuelve a entrar para guardar en tu cuenta.' : '📴 Sin conexión: tu progreso se guarda en este dispositivo y se subirá después.';
    aviso.classList.add('show');
  }
  addEventListener('online', subirPendientes);
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') subirPendientes(); });
  addEventListener('pagehide', subirPendientes);

  /* ---------- Temas visibles ---------- */
  const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const visible = t => t.estado === 'abierto' || (t.estado !== 'cerrado' && !!t.fecha && t.fecha <= hoy());
  async function cargarTemas(){
    const r = await fetch('temas.json?v=' + Date.now(), {cache:'no-store'});
    if (!r.ok) throw new Error('temas.json');
    return r.json();
  }

  window.REP6API = {rpc, msg, ERR, configurado, sesion, entrar, registrar, salir, sincronizarTema, programarSubida, subir, subirPendientes,
    cargarTemas, visible, hoy, mergePerfil, mergePartidas};
})();
