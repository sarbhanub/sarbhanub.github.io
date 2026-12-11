(function () {
    function initialize() {
        var navigation = document.querySelector(
            ".terms-page__navigation"
        );

        if (!navigation) return;

        var items = navigation.querySelectorAll(".tag-list__item");

        function updateTagSeparators() {
            for (var i = 0; i < items.length; i++) {
                items[i].classList.remove("line-end");
            }

            for (var i = 0; i < items.length - 1; i++) {
                var currentLink = items[i].querySelector(
                    ".tag-list__link"
                );

                var nextLink = items[i + 1].querySelector(
                    ".tag-list__link"
                );

                if (!currentLink || !nextLink) continue;

                if (nextLink.offsetTop > currentLink.offsetTop) {
                    items[i].classList.add("line-end");
                }
            }
        }

        var frame;

        function scheduleUpdate() {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(updateTagSeparators);
        }

        scheduleUpdate();

        window.addEventListener("resize", scheduleUpdate);

        if (window.ResizeObserver) {
            var observer = new ResizeObserver(scheduleUpdate);
            observer.observe(navigation);
        }

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(scheduleUpdate);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();
