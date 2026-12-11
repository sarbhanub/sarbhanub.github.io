(() => {
    "use strict";

    const script = document.currentScript;
    const goatcounter = script?.dataset.goatcounter?.trim();

    if (!goatcounter) {
        console.error("GoatCounter: missing site code.");
        return;
    }

    const counterURL = `https://${goatcounter}.goatcounter.com/counter/`;
    const REQUEST_TIMEOUT = 5000;

    async function updatePageviews(element) {
        const path = element.dataset.goatcounterPath;
        const countElement = element.querySelector(".post-meta__views-count");
        const labelElement = element.querySelector(".post-meta__views-label");

        if (!path || !countElement || !labelElement) {
            element.setAttribute("aria-busy", "false");
            return;
        }

        try {
            const response = await fetch(
                `${counterURL}${encodeURIComponent(path)}.json`,
                {
                    signal: AbortSignal.timeout(REQUEST_TIMEOUT)
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();
            const count = Number(data.count);

            if (!Number.isSafeInteger(count) || count < 0) {
                throw new Error("Invalid pageview count");
            }

            countElement.textContent = count === 0
                ? "—"
                : count.toLocaleString();

            labelElement.textContent = count === 1
                ? "view"
                : "views";

        } catch (error) {
            console.warn(
                `GoatCounter: unable to retrieve pageviews for ${path}:`,
                error
            );

            countElement.textContent = "—";

        } finally {
            element.setAttribute("aria-busy", "false");
        }
    }

    function initialize() {
        document
            .querySelectorAll("[data-goatcounter-path]")
            .forEach(updatePageviews);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();
