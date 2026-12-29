/* Old / new switch for the control panel.
   index.html (this page) is the old app and always opens first. The new app lives in new/.
   To put the switch back after index.html is regenerated, add this line just before </body>:
   <script src="./version-switch.js"></script>  */
(function(){
  var NEW = './new/' + (new URLSearchParams(location.search).has('app') ? '?app' : '');
  function openNew(){ location.href = NEW; }

  // Desktop: first group of the control panel beside the phone
  var panel = document.querySelector('.phasep');
  if (panel){
    var g = document.createElement('div'); g.id = 'versionSwitch'; g.style.cssText = 'display:flex;flex-direction:column;gap:8px';
    g.innerHTML = '<div class="pgrp" style="border-top:0;padding-top:0"><div class="ph"><span>App version</span></div>' +
      '<div class="pseg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button type="button" aria-pressed="true">Old</button><button type="button" data-ver="new" aria-pressed="false">New</button></div></div>';
    g.querySelector('[data-ver]').onclick = openNew;
    panel.insertBefore(g, panel.children[1] || null);
  }

  // Phone: the press-and-hold sheet is drawn inside each section, so add the same control to its header when it opens
  function addToSheet(doc){
    var head = doc.getElementById('cpHead'); if (!head || head.querySelector('[data-ver]')) return;
    var on = 'background:#3a3b3f;color:var(--ink)', off = 'background:transparent;color:var(--muted)', b = ';height:34px;border:0;border-radius:6px;font-size:14px;font-weight:500;padding:0';
    var d = doc.createElement('div'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'App version');
    d.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;background:var(--chip);border-radius:8px;padding:3px';
    d.innerHTML = '<button type="button" aria-pressed="true" style="' + on + b + '">Old app</button><button type="button" data-ver="new" aria-pressed="false" style="' + off + b + '">New app</button>';
    d.querySelector('[data-ver]').onclick = openNew;
    head.appendChild(d);
  }
  function watch(f){
    var doc; try { doc = f.contentDocument; } catch(e){} if (!doc || !doc.documentElement || doc.__verWatch) return; doc.__verWatch = true;
    new MutationObserver(function(){ if (doc.documentElement.classList.contains('cp-open')) addToSheet(doc); }).observe(doc.documentElement, { attributes:true, attributeFilter:['class'] });
  }
  document.querySelectorAll('#screen iframe').forEach(function(f){ f.addEventListener('load', function(){ watch(f); }); watch(f); });
})();
