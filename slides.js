(() => {
  const section = document.getElementById("slides");
  if (!section) return;

  const frame = section.querySelector(".slides-frame");
  const standalone = section.querySelector("[data-slides-presentation]");
  const localFile = location.protocol === "file:";
  const expectedOrigin = localFile ? "null" : location.origin;
  const deckFragment = /^#(?:map|(?:slide|case)\/[1-9]\d*|topic\/[a-z]+(?:-[a-z]+)*(?:\/\d+)?)$/;

  function rememberPosition(hash) {
    if (hash === "" || (typeof hash === "string" && deckFragment.test(hash))) {
      standalone.hash = hash;
    }
  }

  window.addEventListener("message", event => {
    if (event.source !== frame.contentWindow || event.origin !== expectedOrigin) return;
    if (event.data?.type === "wine-tutorial-position") rememberPosition(event.data.hash);
  });

  function openStandalone(event) {
    if (event.type === "auxclick" && event.button !== 1) return;
    if (!localFile) rememberPosition(frame.contentWindow.location.hash);
    // Local file documents have opaque origins and require a wildcard target.
    frame.contentWindow.postMessage({ type: "wine-tutorial-pause" }, localFile ? "*" : expectedOrigin);
  }

  standalone.addEventListener("click", openStandalone);
  standalone.addEventListener("auxclick", openStandalone);
})();
