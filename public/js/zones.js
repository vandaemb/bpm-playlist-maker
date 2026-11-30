// Hartslagzones-rekenmachine voor de gids over hartslagzones. Schatting volgens Tanaka: 208 - 0,7 x leeftijd (of je gemeten maximum).
const age = document.getElementById("hr-age");
const maxField = document.getElementById("hr-max");
const result = document.getElementById("hr-result");
const rows = [...document.querySelectorAll("tr[data-zone]")];

function update() {
  const measured = Number(maxField.value);
  const years = Number(age.value);
  let max = 0;
  if (Number.isFinite(measured) && measured >= 100 && measured <= 230) max = Math.round(measured);
  else if (Number.isFinite(years) && years >= 10 && years <= 99) max = Math.round(208 - 0.7 * years);
  const unit = result.dataset.unit;
  for (const r of rows) {
    const cell = r.querySelector(".hr-range");
    cell.textContent = max ? `${Math.round((max * Number(r.dataset.lo)) / 100)}–${Math.round((max * Number(r.dataset.hi)) / 100)} ${unit}` : "–";
  }
  result.hidden = !max;
  if (max) result.textContent = result.dataset.tpl.replace("{n}", String(max));
}
age.addEventListener("input", update);
maxField.addEventListener("input", update);
