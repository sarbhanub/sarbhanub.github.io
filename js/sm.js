(() => {
    "use strict";

    document.querySelectorAll(".show-more").forEach((button) => {
        const section = button.closest(".content-section");
        const list = section?.querySelector(".content-list");
        const template = section?.querySelector(".show-more-template");

        if (!list || !template) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const duration = 200;
        const stagger = 20;

        const moreLabel = button.getAttribute("aria-label");
        const lessLabel = moreLabel.replace("Show more", "Show fewer");

        let busy = false;

        button.addEventListener("click", () => {
            if (busy) return;

            const expanded =
                button.getAttribute("aria-expanded") === "true";

            busy = true;
            button.disabled = true;

            button.setAttribute("aria-expanded", String(!expanded));
            button.setAttribute(
                "aria-label",
                expanded ? moreLabel : lessLabel
            );

            if (expanded) {
                const items = Array.from(
                    list.querySelectorAll("[data-show-more-item]")
                );

                if (reducedMotion.matches) {
                    items.forEach((item) => item.remove());
                    finish();
                    return;
                }

                items.forEach((item, index) => {
                    item.style.height =
                        `${item.getBoundingClientRect().height}px`;

                    item.style.setProperty(
                        "--show-more-delay",
                        `${(items.length - index - 1) * stagger}ms`
                    );
                });

                list.offsetHeight;

                requestAnimationFrame(() => {
                    items.forEach((item) => {
                        item.style.height = "0";
                        item.classList.remove("is-open");
                    });

                    window.setTimeout(() => {
                        items.forEach((item) => item.remove());
                        finish();
                    }, duration + (items.length - 1) * stagger);
                });

            } else {
                const fragment = template.content.cloneNode(true);
                const items = Array.from(fragment.children);

                items.forEach((item, index) => {
                    item.dataset.showMoreItem = "";
                    item.style.height = "0";

                    item.style.setProperty(
                        "--show-more-delay",
                        reducedMotion.matches
                            ? "0ms"
                            : `${index * stagger}ms`
                    );
                });

                list.appendChild(fragment);

                if (reducedMotion.matches) {
                    items.forEach((item) => {
                        item.style.height = "auto";
                        item.classList.add("is-open");
                    });

                    finish();
                    return;
                }

                const heights = items.map((item) => item.scrollHeight);

                requestAnimationFrame(() => {
                    items.forEach((item, index) => {
                        item.style.height = `${heights[index]}px`;
                        item.classList.add("is-open");
                    });

                    window.setTimeout(() => {
                        items.forEach((item) => {
                            item.style.height = "auto";
                        });

                        finish();
                    }, duration + (items.length - 1) * stagger);
                });
            }
        });

        function finish() {
            busy = false;
            button.disabled = false;
        }
    });
})();
