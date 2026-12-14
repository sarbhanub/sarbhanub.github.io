(() => {
    "use strict";

    function initialize() {
        // Pointer-responsive colour and a subtle magnetic pull for tag links.
        document.querySelectorAll(".tag-list__link").forEach(link => {
            link.addEventListener("pointerenter", event => {
                if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

                const duration = 2.4 + Math.random() * 2.4;
                link.style.setProperty("--wobble-duration", `${duration.toFixed(2)}s`);
            }, { passive: true });

            link.addEventListener("pointermove", event => {
                if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

                const rect = link.getBoundingClientRect();
                if (!rect.width || !rect.height) return;

                const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
                const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

                // The cursor attracts the tag by no more than 2.5px per axis.
                link.style.setProperty("--magnet-x", `${(relativeX * 5).toFixed(2)}px`);
                link.style.setProperty("--magnet-y", `${(relativeY * 5).toFixed(2)}px`);
                link.style.setProperty("--pointer-x", `${((relativeX + 0.5) * 100).toFixed(2)}%`);
                link.style.setProperty("--pointer-y", `${((relativeY + 0.5) * 100).toFixed(2)}%`);
            }, { passive: true });

            link.addEventListener("pointerleave", () => {
                link.style.removeProperty("--magnet-x");
                link.style.removeProperty("--magnet-y");
                link.style.removeProperty("--pointer-x");
                link.style.removeProperty("--pointer-y");
                link.style.removeProperty("--wobble-duration");
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();
