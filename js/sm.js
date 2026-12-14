(() => {
    "use strict";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const duration = 200;
    const stagger = 20;

    document.querySelectorAll(".show-more").forEach((button) => {
        const section = button.closest(".content-section");
        const list = section?.querySelector(".content-list");
        const template = section?.querySelector(".show-more-template");
        const text = button.querySelector(".show-more__text");

        if (!list || !template || !text) return;

        const moreLabel = button.getAttribute("aria-label") || "Show more items";
        const lessLabel = moreLabel.replace(/^Show more/i, "Show fewer");

        let busy = false;

        function updateState(expanded) {
            button.setAttribute("aria-expanded", String(expanded));
            button.setAttribute(
                "aria-label",
                expanded ? lessLabel : moreLabel
            );

            text.textContent = expanded ? "show less" : "show more";
        }

        function finish() {
            busy = false;
        }

        function animate(items, expanding) {
            if (!items.length) {
                finish();
                return;
            }

            if (reducedMotion.matches) {
                if (!expanding) {
                    items.forEach((item) => item.remove());
                } else {
                    items.forEach((item) => {
                        item.style.height = "auto";
                        item.classList.add("is-open");
                    });
                }

                finish();
                return;
            }

            items.forEach((item, index) => {
                const delay = expanding
                    ? index * stagger
                    : (items.length - index - 1) * stagger;

                item.style.setProperty(
                    "--show-more-delay",
                    `${delay}ms`
                );

                if (!expanding) {
                    item.style.height =
                        `${item.getBoundingClientRect().height}px`;
                }
            });

            if (!expanding) list.offsetHeight;

            requestAnimationFrame(() => {
                items.forEach((item) => {
                    item.style.height = expanding
                        ? `${item.scrollHeight}px`
                        : "0";

                    item.classList.toggle("is-open", expanding);
                });

                window.setTimeout(() => {
                    items.forEach((item) => {
                        if (expanding) {
                            item.style.height = "auto";
                        } else {
                            item.remove();
                        }
                    });

                    finish();
                }, duration + (items.length - 1) * stagger);
            });
        }

        button.addEventListener("click", () => {
            if (busy) return;

            const expanded =
                button.getAttribute("aria-expanded") === "true";

            busy = true;
            updateState(!expanded);

            if (expanded) {
                const items = Array.from(
                    list.querySelectorAll("[data-show-more-item]")
                );

                animate(items, false);
            } else {
                const fragment = template.content.cloneNode(true);
                const items = Array.from(fragment.children);

                items.forEach((item) => {
                    item.dataset.showMoreItem = "";
                    item.style.height = "0";
                });

                list.appendChild(fragment);
                animate(items, true);
            }
        });
    });
})();
