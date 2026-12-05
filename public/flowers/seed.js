/* Picks a random garden for each visit, as js/app.js does in the original
   Flowers project (https://github.com/willlllllllllllllllllllllllllllllllliam/flowers, MIT).
   The notes part of app.js is not used here: garden.js only needs a seed. */
(() => {
  "use strict";
  const count = Math.max(
    1,
    Array.isArray(window.FlowersCompositions)
      ? window.FlowersCompositions.length
      : 0,
  );
  const words = new Uint32Array(3);
  if (window.crypto?.getRandomValues) window.crypto.getRandomValues(words);
  else
    for (let i = 0; i < words.length; i += 1)
      words[i] = Math.floor(Math.random() * 4294967296);
  // Avoid showing the same garden twice in a row.
  let previous = null;
  try {
    const stored = Number(
      window.sessionStorage?.getItem("flowers:last-composition"),
    );
    if (count > 1 && Number.isInteger(stored) && stored >= 1 && stored <= count)
      previous = stored;
  } catch {}
  let number =
    1 +
    Math.floor((words[0] / 4294967296) * (previous === null ? count : count - 1));
  if (previous !== null && number >= previous) number += 1;
  try {
    window.sessionStorage?.setItem("flowers:last-composition", String(number));
  } catch {}
  const seed = `flowers-v2:${String(number).padStart(2, "0")}:${words[1].toString(36)}-${words[2].toString(36)}`;
  window.FlowersNotes = Object.freeze({ getState: () => ({ seed }) });
})();
