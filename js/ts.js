(() => {
    "use strict";

    function initialize() {
        /**
         * Schedule layout recalculation.
         */
        function createScheduler(callback) {
            let frame;

            return () => {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(callback);
            };
        }

        /**
         * Observe layout changes.
         */
        function observeLayout(container, callback) {
            const scheduleUpdate = createScheduler(callback);

            scheduleUpdate();

            window.addEventListener("resize", scheduleUpdate, {
                passive: true
            });

            if ("ResizeObserver" in window) {
                const observer = new ResizeObserver(scheduleUpdate);
                observer.observe(container);
            }

            if (document.fonts?.ready) {
                document.fonts.ready.then(scheduleUpdate);
            }
        }

        /**
         * Tags index and post tags.
         * Hide separators at the end of wrapped rows.
         */
        const tagLists = document.querySelectorAll(
            ".terms-page__navigation .tag-list, .post-tags__list"
        );

        tagLists.forEach((list) => {
            const items = Array.from(
                list.querySelectorAll(
                    ".tag-list__item, .post-tags__item"
                )
            );

            if (!items.length) return;

            function updateTagSeparators() {
                items.forEach((item, index) => {
                    const nextItem = items[index + 1];

                    const lineEnd = !!nextItem &&
                        nextItem.getBoundingClientRect().top >
                        item.getBoundingClientRect().top + 1;

                    item.classList.toggle("line-end", lineEnd);
                });

                items[items.length - 1].classList.remove("line-end");
            }

            observeLayout(list, updateTagSeparators);
        });

        /**
         * Post metadata.
         * Hide separators at the beginning of wrapped rows.
         */
        const metadata = document.querySelectorAll(".post-meta");

        metadata.forEach((meta) => {
            const items = Array.from(meta.children);

            if (!items.length) return;

            function updateMetadataSeparators() {
                items.forEach((item, index) => {
                    const previousItem = items[index - 1];

                    const lineStart = !!previousItem &&
                        item.getBoundingClientRect().top >
                        previousItem.getBoundingClientRect().top + 1;

                    item.classList.toggle("line-start", lineStart);
                });
            }

            observeLayout(meta, updateMetadataSeparators);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();
