/* ============================================================
   hub.js  —  OAT Travel AI for QA Knowledge Hub
   SharePoint-compatible tab navigation
   • No inline event handlers  (CSP-compliant)
   • No inline <script> blocks (CSP-compliant)
   • Event delegation on .tab-nav — one listener, zero onclick
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Tab switching ─────────────────────────────────────── */
  var tabNav = document.querySelector('.tab-nav');
  if (!tabNav) return;

  tabNav.addEventListener('click', function (e) {

    /* Walk up from click target to find the .tab-btn */
    var btn = e.target;
    while (btn && btn !== tabNav) {
      if (btn.classList && btn.classList.contains('tab-btn')) break;
      btn = btn.parentElement;
    }
    if (!btn || !btn.classList.contains('tab-btn')) return;

    var tabId = btn.getAttribute('data-tab');
    if (!tabId) return;

    /* Deactivate all buttons and panels */
    var allBtns   = tabNav.querySelectorAll('.tab-btn');
    var allPanels = document.querySelectorAll('.tab-panel');

    for (var i = 0; i < allBtns.length;   i++) allBtns[i].classList.remove('active');
    for (var j = 0; j < allPanels.length; j++) allPanels[j].classList.remove('active');

    /* Activate the clicked button and its corresponding panel */
    btn.classList.add('active');
    var panel = document.getElementById(tabId);
    if (panel) panel.classList.add('active');
  });

});
