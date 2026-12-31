/* =====================================================================
 * 19. BOOT
 * ===================================================================== */
rebuildNimContent();
applyTheme();
render();
syncCatalog();
setInterval(() => { if (!document.hidden) syncCatalog(); }, 300000);
if (getRoute() !== '/admin' && (!state.profile?.nama || !hasValidNim()) && !sessionStorage.getItem('pemstat_acc_prompted')) {
  sessionStorage.setItem('pemstat_acc_prompted', '1');
  setTimeout(() => { if (getRoute() !== '/admin') openAccountModal(); }, 250);
}
