/* Botón flotante de WhatsApp para compras al detalle.
   Al tocarlo muestra las tres sedes y el cliente escoge dónde va a comprar.
   Los enlaces usan api.whatsapp.com (no wa.me) para que el selector de sede
   del catálogo, que intercepta los enlaces wa.me, no los cambie. */
(function(){
  if (window.__waDetal) return; window.__waDetal = true;
  var SEDES = [
    { n: 'Boleíta',     t: '0424-1450311', w: '584241450311', d: 'Caracas' },
    { n: 'Chaguaramos', t: '0424-1541530', w: '584241541530', d: 'Caracas' },
    { n: 'La Guaira',   t: '0412-8434841', w: '584128434841', d: 'Delivery dentro de La Guaira' }
  ];
  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2-.2-.2-.5-.3z"/></svg>';

  var css =
    '.wad-b{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:44;display:flex;align-items:center;gap:8px;padding:0;border:0;background:none;cursor:pointer;font-family:system-ui,sans-serif;-webkit-tap-highlight-color:transparent}' +
    '.wad-b .wad-i{width:60px;height:60px;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;border:3px solid #16171A;box-shadow:4px 4px 0 #FDF500,0 6px 18px rgba(0,0,0,.25);transition:transform .15s}' +
    '.wad-b .wad-i svg{width:32px;height:32px}' +
    '.wad-b:hover .wad-i{transform:scale(1.06)}' +
    '.wad-b:focus-visible{outline:none}.wad-b:focus-visible .wad-i{outline:3px solid #16171A;outline-offset:3px}' +
    '.wad-b .wad-l{order:-1;background:#16171A;color:#fff;font:700 14px/1.15 system-ui,sans-serif;padding:8px 12px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.25);text-align:right}' +
    '.wad-b .wad-l b{display:block;color:#FDF500;font-size:12px;font-weight:700}' +
    'body.hascart .wad-b{bottom:calc(84px + env(safe-area-inset-bottom,0px))}' +
    '.wad-p{position:fixed;right:14px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:47;width:min(340px,calc(100vw - 28px));background:#fff;color:#16171A;border:3px solid #16171A;border-top:8px solid #FDF500;border-radius:16px;box-shadow:6px 6px 0 #FDF500,0 12px 40px rgba(0,0,0,.35);padding:16px 14px 14px;font-family:system-ui,sans-serif}' +
    'body.hascart .wad-p{bottom:calc(158px + env(safe-area-inset-bottom,0px))}' +
    '.wad-p[hidden]{display:none}' +
    '.wad-p h3{margin:0 30px 4px 0;font:700 21px/1.1 "BC",system-ui,sans-serif}' +
    '.wad-p p{margin:0 0 10px;color:#5C5A52;font-size:14px;line-height:1.3}' +
    '.wad-x{position:absolute;right:8px;top:4px;border:0;background:none;font-size:28px;line-height:1;cursor:pointer;color:#5C5A52;padding:4px 8px}' +
    '.wad-o{display:flex;align-items:center;gap:12px;margin-top:8px;padding:11px 12px;border:2px solid #16171A;border-radius:12px;color:#16171A;text-decoration:none;background:#fff}' +
    '.wad-o:hover,.wad-o:focus-visible{background:#25D366;border-color:#25D366;color:#fff;outline:none}' +
    '.wad-o .wad-oi{flex:none;width:38px;height:38px;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center}' +
    '.wad-o:hover .wad-oi,.wad-o:focus-visible .wad-oi{background:#fff;color:#25D366}' +
    '.wad-o .wad-oi svg{width:22px;height:22px}' +
    '.wad-o span{display:flex;flex-direction:column;min-width:0}' +
    '.wad-o strong{font:700 18px/1.1 "BC",system-ui,sans-serif}' +
    '.wad-o small{font-size:13px;line-height:1.25;opacity:.85}' +
    '@media (max-width:560px){.wad-b .wad-l{display:none}.wad-b .wad-i{width:56px;height:56px}}' +
    '@media print{.wad-b,.wad-p{display:none!important}}';

  function init(){
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'wad-b';
    btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'WhatsApp para compras al detalle: escoge tu sede');
    btn.innerHTML = '<span class="wad-i">' + ICO + '</span><span class="wad-l" aria-hidden="true">Compras al detalle<b>Escríbenos por WhatsApp</b></span>';

    var msg = function(s){ return 'Hola, quiero comprar al detalle en la sede ' + s.n + '.'; };
    var p = document.createElement('div');
    p.className = 'wad-p'; p.hidden = true;
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-labelledby', 'wad-t');
    p.innerHTML = '<button type="button" class="wad-x" aria-label="Cerrar">×</button>' +
      '<h3 id="wad-t">¿En qué tienda quieres comprar?</h3>' +
      '<p>Compras al detalle: escoge tu sede y te atiende su WhatsApp.</p>' +
      SEDES.map(function(s){
        var href = 'https://api.whatsapp.com/send?phone=' + s.w + '&text=' + encodeURIComponent(msg(s));
        return '<a class="wad-o" target="_blank" rel="noopener" href="' + href + '" data-sede="' + s.n + '">' +
          '<span class="wad-oi">' + ICO + '</span><span><strong>' + s.n + '</strong><small>' + s.t + ' · ' + s.d + '</small></span></a>';
      }).join('');

    document.body.appendChild(p); document.body.appendChild(btn);

    function abrir(){ p.hidden = false; btn.setAttribute('aria-expanded', 'true'); var a = p.querySelector('.wad-o'); if (a) a.focus(); }
    function cerrar(){ p.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function(){ if (p.hidden) abrir(); else cerrar(); });
    p.addEventListener('click', function(e){
      if (e.target.closest('.wad-x')) { cerrar(); btn.focus(); return; }
      if (e.target.closest('.wad-o')) setTimeout(cerrar, 300);
    });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !p.hidden) { cerrar(); btn.focus(); } });
    document.addEventListener('click', function(e){ if (!p.hidden && !p.contains(e.target) && !btn.contains(e.target)) cerrar(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
