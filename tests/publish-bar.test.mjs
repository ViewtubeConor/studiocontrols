import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../publish-bar.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../publish-bar.js", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const shell = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const fieldLabelCss = readFileSync(new URL("../field-labels.css", import.meta.url), "utf8");

test("publish bar adds no tier values: geometry comes from tokens.css", () => {
  assert.doesNotMatch(css, /--sc-(micro|mini|compact|medium|standard|supreme|macro|titanic)-/);
  assert.doesNotMatch(css, /--sc-(height|stroke|radius|font-size|rail-size|split-rail-track)\s*:/);
  assert.match(tokens, /--sc-split-rail-track:/);
});

test("rails reuse the split-rail track and divider stroke", () => {
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail,\s*\.pb-stack\s*\{[^}]*flex:\s*0 0 var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail\s*\{[^}]*border-right:\s*var\(--sc-stroke\)/s);
  assert.match(css, /\.pb-bar \.pb-stack\s*\{[^}]*border-left:\s*var\(--sc-stroke\)/s);
});

test("trigger text inherits the library face and weight", () => {
  assert.match(js, /class="sc-split-label sc-face pb-face"/);
  assert.match(shell, /\.sc-split-label\s*\{[^}]*font-weight:\s*1000/s);
  assert.doesNotMatch(css, /\.pb-face\s*\{[^}]*font-weight/s);
});

test("time and date steppers both use the canonical Chevron Buttons rail factory", () => {
  assert.match(js, /StudioChevronButtons\.createRail\(\{[\s\S]*?directions:\s*\["up",\s*"down"\]/);
  assert.match(js, /railClass:\s*"sc-word-rail sc-split-rail pb-stack/);
  assert.match(js, /labels:\s*\{\s*up:/);
  assert.ok((js.match(/StudioChevronButtons\.createRail\(/g) || []).length >= 2, "time and date must both use the canonical rail factory");
  assert.match(js, /data-time-stepper/);
  assert.match(js, /data-date-stepper/);
  assert.doesNotMatch(js, /StudioRailElements\.chevronSvg/);
});

test("press and hold matches the number-controls delay and repeat", () => {
  assert.match(js, /setTimeout\(repeat, 350\)/);
  assert.match(js, /let delay = 100/);
});

test("no pp- specimen classes, emoji or text-glyph chevrons", () => {
  assert.doesNotMatch(css + js, /\bpp-/);
  assert.doesNotMatch(js, /[\u2713\u2039\u203A]/);
});

test("rail tracks override the library rail-size cap so the face stays square", () => {
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail,\s*\.pb-stack\s*\{[^}]*min-width:\s*var\(--sc-split-rail-track\)[^}]*max-width:\s*var\(--sc-split-rail-track\)/s);
});

test("only the outer rails take the corner radius; interior rails are square", () => {
  assert.match(js, /rail\(CLK, "inner"\)/);
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.match(css, /\.pb-stack\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
});

test("rail icons are not nudged off-centre", () => {
  assert.match(css, /\.pb-part\s*>\s*\.sc-rail \.sc-icon\s*\{[^}]*transform:\s*none/s);
});

test("date face shows month/day numerals only", () => {
  assert.match(js, /const faceText = \(iso\) => `\$\{utc\(iso\)\.getUTCMonth\(\) \+ 1\}\/\$\{utc\(iso\)\.getUTCDate\(\)\}`/);
  assert.match(js, /dateFace\.textContent = faceText\(s\.date\)/);
});

test("hours and minutes are adjacent sections with three-column option grids", () => {
  assert.match(js, /pb-time-group pb-hours/);
  assert.match(js, /pb-time-group pb-minutes/);
  assert.match(css, /\.pb-time\s*\{[^}]*grid-template-columns:\s*repeat\(2,minmax\(0,1fr\)\)/s);
  assert.match(css, /\.pb-time-options\s*\{[^}]*grid-template-columns:\s*repeat\(3,minmax\(0,1fr\)\)/s);
  assert.doesNotMatch(css + js, /pb-g3|pb-scroll/);
});

test("hour and minute headings are simple semantic composition labels, not fixed-label Elements", () => {
  assert.ok(js.includes('class="pb-time-heading" data-pb-heading role="heading" aria-level="3">HOUR'));
  assert.ok(js.includes('class="pb-time-heading" data-pb-heading role="heading" aria-level="3">MIN'));
  assert.doesNotMatch(js, /data-pb-label|StudioFieldLabels\.createFixedLabel/);
  assert.match(css, /\.pb-time-heading\s*\{[^}]*display:flex[^}]*align-items:center[^}]*justify-content:center/s);
  assert.match(css, /\.pb-time-heading\s*\{[^}]*font-weight:\s*800/s);
});

test("publisher menu has a Schedule Now action row with no passed-time status section", () => {
  assert.match(js, /<div class="pb-action-row"><button[^>]*data-go>SCHEDULE NOW<\/button><\/div>/);
  assert.doesNotMatch(js, /THAT TIME HAS PASSED|aria-live="polite"|\.pb-foot/);
  assert.match(js, /q\("\[data-go\]"\)\.disabled = !selectedAvailable/);
});

test("publisher sections size naturally without fixed date/time or status footer", () => {
  assert.match(css, /\.pb-sides\s*\{[^}]*grid-template-columns:\s*minmax\(0,1fr\)/s);
  assert.match(css, /\.pb-action-row\s*\{[^}]*display:flex/s);
  assert.doesNotMatch(js + css, /THAT TIME HAS PASSED|aria-live="polite"|\.pb-foot/);
  assert.doesNotMatch(css, /grid-template-columns:\s*minmax\(0,2fr\) minmax\(0,1fr\)/);
});

test("publisher panel uses the shared native top layer and stable anchor positioning", () => {
  assert.match(js, /StudioDropdownLayer\?\.attach\(anchor, panel\)/);
  assert.match(js, /StudioDropdownLayer\?\.open\(panel\)/);
  assert.match(js, /StudioDropdownLayer\?\.close\(panel\)/);
  assert.match(css, /:popover-open[^}]*animation:\s*pb-panel-enter/);
  assert.match(shell, /position-try-fallbacks:\s*flip-block/);
  assert.doesNotMatch(js, /getBoundingClientRect|scrollTo\(|scrollIntoView/);
});

test("publisher panel has a restrained primary-and-black lower shadow", () => {
  assert.match(css, /box-shadow:[^;]*color-mix\(in srgb,var\(--sc-primary\)[^;]*#000/s);
});

test("quick dates use compact stacked labels and dates", () => {
  assert.ok(js.includes('class="pb-q-label"'));
  assert.ok(js.includes('class="pb-q-date"'));
  assert.ok(css.includes(".pb-quick { display:grid; grid-template-columns:repeat(3,minmax(0,1fr));"));
  assert.ok(css.includes("min-height:calc(var(--sc-height) * 1.2)"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size) * .42)"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size) * .72)"));
});
test("calendar period navigation is the canonical Word Controls double-sided Arrow Toggle", () => {
  assert.match(js, /StudioWordToggles\.createWordControl/);
  assert.match(js, /layout:\s*"arrow"/);
  assert.match(js, /arrowSide:\s*"double"/);
  assert.match(js, /data-calendar-controller/);
  assert.doesNotMatch(js, /data-calendar-period|pb-arrow-toggle/);
});

test("trigger fills its available width with equal date and time columns", () => {
  assert.match(css, /\.pb \.pb-bar\s*\{[^}]*width:\s*100%[^}]*grid-template-columns:\s*repeat\(2,minmax\(0,1fr\)\)/s);
  assert.match(css, /\.pb-part\s*\{[^}]*flex:\s*1 1 0/s);
  assert.match(css, /\.pb-bar button\.pb-face\s*\{[^}]*flex:\s*1 1 0/s);
});


test("calendar day cells use half spacing and shorter tier-scaled numerals", () => {
  assert.match(css, /\.pb-g7\s*\{[^}]*gap:calc\(var\(--sc-dropdown-row-gap\) \* \.5\)/s);
  assert.match(css, /\.pb-g7\s+\.sc-option\s*\{[^}]*font-size:min\(calc\(var\(--sc-font-size\) \* \.9\),calc\(100cqi \/ 7 \* \.62\)\)/s);
  assert.match(css, /\.pb-g7\s+\.sc-option\s*\{[^}]*height:calc\(var\(--sc-height\) \* \.82\)[^}]*min-height:calc\(var\(--sc-height\) \* \.82\)/s);
  assert.match(css, /\.pb-week\s*,\s*\.pb-g7\s*\{[^}]*grid-template-columns:repeat\(7,minmax\(0,1fr\)\)/s);
  assert.match(css, /\.pb-g7\s+\.sc-option\s*\{[^}]*min-height:calc\(var\(--sc-height\) \* \.82\)/s);
});


test("quick date shortcuts are Today, Tomorrow and Next Day in one compact three-column row", () => {
  assert.ok(js.includes('const quick = [["TODAY", today], ["TOMORROW", addDays(today, 1)], ["NEXT DAY", addDays(today, 2)]];'));
  assert.ok(!js.includes("+1 WEEK") && !js.includes('"SATURDAY"'));
  assert.ok(css.includes("grid-template-columns:repeat(3,minmax(0,1fr))"));
  assert.ok(css.includes("min-height:calc(var(--sc-height) * 1.2)"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size) * .42)"));
  assert.ok(css.includes("font-size:calc(var(--sc-font-size) * .72)"));
});


test("hour and minute option grids use three columns", () => {
  assert.match(css, /\.pb-time-options\s*\{[^}]*grid-template-columns:\s*repeat\(3,minmax\(0,1fr\)\)/s);
});

test("time and day numerals scale up by tier but cap to the available cell width", () => {
  assert.match(css, /\.pb-time-options \.sc-option\s*\{[^}]*font-size:min\(calc\(var\(--sc-font-size\) \* \.78\),calc\(100cqi \/ 6 \* \.54\)\)/s);
  assert.match(css, /\.pb-g7 \.sc-option\s*\{[^}]*font-size:min\(calc\(var\(--sc-font-size\) \* \.9\),calc\(100cqi \/ 7 \* \.62\)\)/s);
});

test("calendar month/year navigation uses the canonical Word Controls Arrow Toggle", () => {
  assert.match(js, /StudioWordToggles\.createWordControl/);
  assert.match(js, /layout:\s*"arrow"/);
  assert.match(js, /arrowSide:\s*"double"/);
  assert.match(js, /data-calendar-controller/);
  assert.doesNotMatch(js, /data-calendar-period|pb-arrow-toggle|createDisclosureButton|data-picker-mount/);
});

test("hour and minute headings do not depend on the corrupted fixed-label Element design", () => {
  assert.match(js, /data-pb-heading/);
  assert.doesNotMatch(js, /StudioFieldLabels\.createFixedLabel|data-pb-label/);
});

test("trigger date and time sections share the available row width equally", () => {
  assert.match(css, /\.pb \.pb-bar\s*\{[^}]*grid-template-columns:\s*repeat\(2,minmax\(0,1fr\)\)/s);
  assert.match(css, /\.pb-part\s*\{[^}]*flex:\s*1 1 0/s);
  assert.match(css, /\.pb-bar button\.pb-face\s*\{[^}]*flex:\s*1 1 0/s);
});

test("field label source exposes the reusable fixed-label Element factory", () => {
  const labels = readFileSync(new URL("../field-labels.js", import.meta.url), "utf8");
  assert.match(labels, /createFixedLabel/);
  assert.match(labels, /StudioFieldLabels/);
  assert.match(labels, /fieldLabel = "fixed"/);
  assert.match(labels, /labelKind = "fixed"/);
});


test("calendar header is rebuilt from the shared Word Controls Arrow Toggle source", () => {
  assert.match(js, /StudioWordToggles\.createWordControl/);
  assert.match(js, /layout:\s*"arrow"/);
  assert.match(js, /arrowSide:\s*"double"/);
  assert.match(js, /calendarMonths/);
  assert.match(js, /monthByLabel/);
  assert.match(js, /addMonths\(firstMonth,\s*index\)/);
  assert.doesNotMatch(js, /StudioChevronButtons\.createRail\(\{[\s\S]*?directions:\s*\["left",\s*"right"\]/);
});

test("publisher trigger remains full width when its two equal sections wrap", () => {
  assert.match(css, /\.pb \.pb-bar\s*\{[^}]*width:\s*100%/s);
  assert.match(css, /@container \(max-width:880px\)[\s\S]*?\[data-size="titanic"\] \.pb-part\s*\{[^}]*width:\s*100%/);
  assert.match(css, /\[data-size="standard"\] \.pb \.pb-bar button\.pb-face\s*\{[^}]*flex:\s*1 1 auto/s);
});

test("hour and minute headings use simple spacing and no fixed-label tier overrides", () => {
  assert.match(css, /\.pb-time-group\s*\{[^}]*gap:calc\(var\(--sc-dropdown-row-gap\) \* \.5\)/s);
  assert.match(css, /\.pb-time-heading\s*\{[^}]*min-height:calc\(var\(--sc-height\) \* \.55\)/s);
  assert.doesNotMatch(css, /\.pb-heads|\.pb-fixed-label|--sc-pb-label-height|--sc-fl-font/);
});


test("date trigger has a canonical up/down day stepper beside the month/day value", () => {
  assert.match(js, /pb-date-stack/);
  assert.match(js, /data-date-step/);
  assert.match(js, /StudioChevronButtons\.createRail\(\{[\s\S]*?directions:\s*\["up",\s*"down"\]/);
  assert.match(js, /addDays\(s\.date,\s*delta\)/);
});

test("Schedule Now action row is first in the open menu and successful activation closes it", () => {
  assert.match(js, /<div class="pb-action-row"><button[^>]*data-go>SCHEDULE NOW<\/button><\/div>[\s\S]*?<div class="pb-sides">/);
  assert.match(js, /if \(d\.go !== undefined\)[\s\S]*?setOpen\(false\)[\s\S]*?publishschedule/);
});

test("quick-date shortcuts close the menu after selecting their date", () => {
  assert.match(js, /data-quick-date/);
  assert.match(js, /if \(d\.quickDate\) setOpen\(false\)/);
});


test("day, hour and minute choices are shorter than square and keep their longest values readable", () => {
  assert.match(css, /\.pb-g7 \.sc-option\s*\{[^}]*height:calc\(var\(--sc-height\) \* \.82\)[^}]*aspect-ratio:\s*auto/s);
  assert.match(css, /\.pb-time-options \.sc-option\s*\{[^}]*height:calc\(var\(--sc-height\) \* \.82\)[^}]*aspect-ratio:\s*auto/s);
  assert.match(css, /\.pb-time-options \.sc-option\s*\{[^}]*font-size:min\(/s);
  assert.match(css, /\.pb-g7 \.sc-option\s*\{[^}]*font-size:min\(/s);
  assert.match(js, /":" \+ pad\(i \* 5\)/);
});

test("calendar controller inherits canonical word-control geometry and typography", () => {
  assert.match(css, /\.pb-head \[data-calendar-controller\]\s*\{[^}]*width:100%[^}]*min-width:0/s);
  assert.doesNotMatch(css, /\.pb-head \[data-calendar-controller\][^}]*display:/);
  assert.doesNotMatch(css, /\.pb-calendar-period\s*\{|\.pb-arrow-toggle\s*\{/);
  assert.doesNotMatch(js, /pb-calendar-controller|pb-calendar-period|pb-arrow-toggle/);
  const controls = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
  assert.match(controls, /\.sc-word-control,\.sc-bar-toggle\s*\{[^}]*font-family:var\(--sc-font\)[^}]*font-size:var\(--sc-font-size\)[^}]*font-weight:1000/s);
  assert.match(controls, /data-layout="arrow"\]\[data-arrow-side="double"\][\s\S]*?grid-template-columns:var\(--sc-split-rail-track\) minmax\(0,1fr\) var\(--sc-split-rail-track\)/);
});

test("Schedule Now action row has no status slot or horizontal inset", () => {
  assert.match(css, /\.pb-action-row\s*\{[^}]*justify-content:flex-start[^}]*padding:var\(--sc-dropdown-menu-padding\) 0 0/s);
  assert.doesNotMatch(js, /THAT TIME HAS PASSED|aria-live="polite"|\.pb-foot/);
  assert.match(css, /\.pb-cal\s*\{[^}]*gap:calc\(var\(--sc-dropdown-row-gap\) \* \.65\)/s);
  assert.match(css, /\.pb-time\s*\{[^}]*padding:calc\(var\(--sc-dropdown-menu-padding\) \* \.65\)/s);
});

test("hour and minute heading and option text use clean tier-scaled sizing", () => {
  assert.match(css, /\.pb-time-heading\s*\{[^}]*font-size:min\(/s);
  assert.match(css, /\.pb-time-heading\s*\{[^}]*font-weight:\s*800/s);
  assert.match(css, /\.pb-time-options \.sc-option\s*\{[^}]*font-size:min\(/s);
  assert.doesNotMatch(css, /\.pb-heads|\.pb-fixed-label|--sc-pb-label-height|--sc-fl-font/);
});


test("calendar month/year controller imports the canonical Word Controls Arrow Toggle", () => {
  assert.match(js, /StudioWordToggles\.createWordControl\(/);
  assert.match(js, /layout:\s*"arrow"/);
  assert.match(js, /arrowSide:\s*"double"/);
  assert.match(js, /data-calendar-controller/);
  assert.doesNotMatch(js, /StudioChevronButtons\.createRail\(\{[\s\S]*?directions:\s*\["left",\s*"right"\]/);
  assert.doesNotMatch(js, /pb-calendar-period|pb-arrow-toggle/);
});

test("calendar controller keeps month navigation chronological across year boundaries", () => {
  assert.match(js, /calendarMonths/);
  assert.match(js, /monthIndex/);
  assert.match(js, /monthByLabel/);
  assert.match(js, /canStep:[^\n]*calendarMonths\[0\]\.label[^\n]*calendarMonths\[calendarMonths\.length - 1\]\.label/);
  assert.match(js, /addMonths\(firstMonth,\s*index\)/);
});


test("weekday headings are larger and lighter than calendar date numerals", () => {
  assert.match(css, /\.pb-week span\\s*\\{[^}]*font-size:min\\(/s);
  assert.match(css, /\.pb-week span\\s*\\{[^}]*font-weight:\\s*700/s);
});

test("quick-date labels are larger but use a reduced text weight", () => {
  assert.match(css, /\.pb-q-label\\s*\\{[^}]*font-size:calc\\(var\\(--sc-font-size\\) \\* \.42\\)/s);
  assert.match(css, /\.pb-q-label\\s*\\{[^}]*font-weight:\\s*750/s);
});

test("hour and minute headings use simple semantic composition styling", () => {
  assert.match(js, /data-pb-heading/);
  assert.doesNotMatch(js, /data-pb-label|StudioFieldLabels\.createFixedLabel/);
  assert.match(css, /\.pb-time-heading\s*\{[^}]*min-height:calc\(var\(--sc-height\) \* \.55\)/s);
  assert.match(css, /\.pb-time-heading\s*\{[^}]*font-weight:\s*800/s);
  assert.doesNotMatch(css, /\.pb-heads|\.pb-fixed-label|--sc-pb-label-height|--sc-fl-font/);
});

test("Schedule Now action row only reserves vertical separation", () => {
  assert.match(css, /\.pb-action-row\s*\{[^}]*padding:var\(--sc-dropdown-menu-padding\) 0 0/s);
  assert.doesNotMatch(css, /\.pb-foot|\.pb-action-row > span/);
});


test("past time options are disabled individually and refresh as time advances", () => {
  assert.match(js, /const isTimeAvailable = \(dateIso, minutes, now = new Date\(\)\)/);
  assert.match(js, /isTimeAvailable\(s\.date, hour \* 60 \+ 55, now\)/);
  assert.match(js, /isTimeAvailable\(s\.date, hourMinutes \+ Number\(b\.dataset\.m\), now\)/);
  assert.match(js, /setInterval\(paintTime, 30000\)/);
  assert.match(js, /clearInterval\(timeAvailabilityTimer\)/);
  assert.match(js, /selectedAvailable/);
});
