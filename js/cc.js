(() => {
    "use strict";

    const copyIcon = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8" y="8" width="13" height="13" rx="2"></rect>
            <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
        </svg>
    `;

    const checkIcon = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 12 4 4L19 6"></path>
        </svg>
    `;

    const errorIcon = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 9v4"></path>
            <path d="M12 17h.01"></path>
            <circle cx="12" cy="12" r="10"></circle>
        </svg>
    `;

    const resetDelay = 1500;

    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        textarea.style.left = "-9999px";

        document.body.appendChild(textarea);

        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);

        const successful = document.execCommand("copy");

        textarea.remove();

        if (!successful) {
            throw new Error("Clipboard copy failed");
        }
    }

    function setButtonState(button, state) {
        button.classList.remove("is-copied", "is-error");

        if (state === "copied") {
            button.innerHTML = checkIcon;
            button.classList.add("is-copied");
            button.setAttribute("aria-label", "Code copied");
            button.title = "Copied!";
            return;
        }

        if (state === "error") {
            button.innerHTML = errorIcon;
            button.classList.add("is-error");
            button.setAttribute("aria-label", "Copy failed");
            button.title = "Copy failed";
            return;
        }

        button.innerHTML = copyIcon;
        button.setAttribute("aria-label", "Copy code");
        button.title = "Copy code";
    }

    function createCopyButton(text) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "code-copy-button";
        button.dataset.copyText = text;
        button.setAttribute("aria-label", "Copy code");
        button.title = "Copy code";
        button.innerHTML = copyIcon;

        let resetTimer;

        button.addEventListener("click", async () => {
            if (button.disabled) {
                return;
            }

            clearTimeout(resetTimer);

            try {
                await copyText(button.dataset.copyText);

                setButtonState(button, "copied");

                resetTimer = setTimeout(() => {
                    setButtonState(button, "default");
                }, resetDelay);
            } catch (error) {
                setButtonState(button, "error");

                resetTimer = setTimeout(() => {
                    setButtonState(button, "default");
                }, resetDelay);
            }
        });

        return button;
    }

    function initializeCodeBlocks() {
        document.querySelectorAll(".main-content pre > code").forEach(code => {
            const pre = code.parentElement;

            if (pre.parentElement.classList.contains("code-block-wrapper")) {
                return;
            }

            const wrapper = document.createElement("div");
            wrapper.className = "code-block-wrapper";

            pre.parentNode.insertBefore(wrapper, pre);
            wrapper.appendChild(pre);

            const button = createCopyButton(code.textContent);
            button.classList.add("code-block-copy-button");

            wrapper.appendChild(button);
        });
    }

    function initialize() {
        initializeCodeBlocks();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();
