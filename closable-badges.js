const badgeRoot = document.querySelector("#direct-primitives");
if (badgeRoot) {
  const family = document.createElement("section");
  family.className = "sc-family sc-closable-badges";
  family.dataset.family = "closable-badges";
  family.setAttribute("aria-labelledby", "sc-closable-badges-title");
  family.innerHTML = `
    <div class="sc-family-heading"><h2 id="sc-closable-badges-title">Closable Badges</h2><p>Borderless badge faces with centered labels and independent close controls.</p></div>
    <div class="sc-closable-badge-grid">
      <div class="sc-closable-badge-stage"><div class="sc-closable-badge" data-layout="standard"><span class="sc-closable-badge__label">STANDARD BADGE</span><button class="sc-closable-badge__close" type="button" aria-label="Remove Standard badge" title="Remove badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg></button></div></div>
      <div class="sc-closable-badge-stage"><div class="sc-closable-badge" data-layout="split-left"><span class="sc-closable-badge__lead" aria-hidden="true">✦</span><span class="sc-closable-badge__label">SPLIT LEFT</span><button class="sc-closable-badge__close" type="button" aria-label="Remove Split left badge" title="Remove badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg></button></div></div>
      <div class="sc-closable-badge-stage"><div class="sc-closable-badge" data-layout="split-right"><span class="sc-closable-badge__label">SPLIT RIGHT</span><button class="sc-closable-badge__close" type="button" aria-label="Remove Split right badge" title="Remove badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg></button></div></div>
      <div class="sc-closable-badge-stage"><div class="sc-closable-badge" data-layout="double"><span class="sc-closable-badge__lead" aria-hidden="true">✦</span><span class="sc-closable-badge__label">DOUBLE SPLIT</span><button class="sc-closable-badge__close" type="button" aria-label="Remove Double split badge" title="Remove badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg></button></div></div>
    </div>`;
  badgeRoot.append(family);
  family.addEventListener("click", (event) => {
    const close = event.target.closest(".sc-closable-badge__close");
    if (!close) return;
    const badge = close.closest(".sc-closable-badge");
    if (badge) badge.hidden = true;
  });
}
