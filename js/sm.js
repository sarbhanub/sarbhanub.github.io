(() => {
    "use strict";

    document.querySelectorAll(".show-more").forEach((button) => {
        const section = button.closest(".content-section");
        const list = section?.querySelector(".content-list");
        const template = section?.querySelector(".show-more-template");
        const label = button.querySelector(".show-more__text");

        if (!list || !template || !label) {
            return;
        }

        button.addEventListener("click", () => {
            const expanded =
                button.getAttribute("aria-expanded") === "true";

            if (expanded) {
                list.querySelectorAll("[data-show-more-item]")
                    .forEach((item) => item.remove());

                label.textContent = "show more";
            } else {
                const items = template.content.cloneNode(true);

                Array.from(items.children).forEach((item) => {
                    item.dataset.showMoreItem = "";
                });

                list.appendChild(items);

                label.textContent = "show less";
            }

            button.setAttribute("aria-expanded", String(!expanded));
        });
    });
})();
