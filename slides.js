(() => {
  const section = document.getElementById("slides");
  if (!section) return;

  const pdf = section.dataset.slidePdf?.trim();
  if (pdf) {
    const download = section.querySelector("[data-slides-download]");
    download.href = pdf;
    download.hidden = false;
    section.querySelector("[data-slides-pdf-note]").hidden = true;
  }

  const viewer = section.querySelector(".slides-viewer");
  if (typeof viewer.showModal !== "function") return;

  const opener = section.querySelector("[data-slides-open]");
  const stage = viewer.querySelector("[data-slides-stage]");
  const closeButton = viewer.querySelector("[data-slides-close]");
  const standalone = section.querySelector("[data-slides-presentation]");
  const detach = viewer.querySelector("[data-slides-detach]");
  const expectedOrigin = location.protocol === "file:" ? "null" : location.origin;
  const deckFragment = /^#(?:map|(?:slide|case)\/[1-9]\d*|topic\/[a-z]+(?:-[a-z]+)*(?:\/\d+)?)$/;

  function setDetachLocation(hash) {
    if (hash === "") detach.href = standalone.href;
    else if (typeof hash === "string" && deckFragment.test(hash)) {
      detach.href = new URL(hash, standalone.href).href;
    }
  }

  window.addEventListener("message", event => {
    const frame = stage.querySelector("iframe");
    if (!frame || event.source !== frame.contentWindow || event.origin !== expectedOrigin) return;
    if (event.data?.type === "wine-tutorial-position") setDetachLocation(event.data.hash);
  });

  opener.hidden = false;
  opener.addEventListener("click", () => {
    setDetachLocation("");
    const frame = document.createElement("iframe");
    frame.title = "Interactive WINE 2026 tutorial presentation";
    frame.allowFullscreen = true;
    frame.addEventListener("load", () => {
      if (viewer.open && document.activeElement === closeButton) frame.focus();
    }, { once: true });
    frame.src = standalone.href;
    stage.replaceChildren(frame);
    viewer.showModal();
    document.documentElement.classList.add("slides-modal-open");
  });

  detach.addEventListener("click", event => {
    if (location.protocol !== "file:") {
      setDetachLocation(stage.querySelector("iframe").contentWindow.location.hash);
    }
    const projector = window.open(detach.href, "_blank");
    if (!projector) return;
    projector.opener = null;
    event.preventDefault();
    viewer.close();
  });

  closeButton.addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => {
    stage.replaceChildren();
    setDetachLocation("");
    document.documentElement.classList.remove("slides-modal-open");
    opener.focus({ preventScroll: true });
  });
})();
