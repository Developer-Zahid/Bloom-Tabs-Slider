new Swiper('[data-swiper="preview"]', {
    grabCursor: true,
    loop: true,
    speed: 700,
    followFinger: false,
    preventInteractionOnTransition: true,
    threshold: 0,
    autoplay: {
    	delay: 3000,
    	disableOnInteraction: false,
    	pauseOnMouseEnter: true // Pause when hovering (desktop)
    },
    // navigation: {
    //     nextEl: "#nextBtn",
    //     prevEl: "#prevBtn"
    // },
    pagination: {
        el: '[data-swiper-pagination="preview"]',
        clickable: true,
    },
    effect: "creative",
    creativeEffect: {
        limitProgress: 1,
        prev: {
            translate: [0, 0, -1],
            // origin: "100% 50%",
        },
        next: {
            translate: [0, 0, -1],
            // origin: "0% 50%",
        }
    },
    on: {
        init: function (swiper) {
            swiper.el.style.setProperty("--_duration", `${swiper.params.speed}ms`);
        },
        touchStart: function (swiper) {
            swiper.allowSlideNext = false;
            swiper.allowSlidePrev = false;
        },
        touchEnd: function (swiper) {
            swiper.allowSlideNext = true;
            swiper.allowSlidePrev = true;
            if (swiper.swipeDirection === "next") {
                swiper.slideNext();
            } else if (swiper.swipeDirection === "prev") {
                swiper.slidePrev();
            }
        },
        slideChangeTransitionStart: function (swiper) {
            const slides = swiper.slides;
            slides.forEach((slide) => {
                slide.querySelector("[data-card='preview']").classList.remove("move-to-back", "move-to-front");
            });

            const leavingSlide = slides[swiper.previousIndex];
            if (leavingSlide) {
                const innerCard = leavingSlide.querySelector("[data-card='preview']");
                if (innerCard) innerCard.classList.add("move-to-back");
            }

            const enteringSlide = slides[swiper.activeIndex];
            if (enteringSlide) {
                const innerCard = enteringSlide.querySelector("[data-card='preview']");
                if (innerCard) innerCard.classList.add("move-to-front");
            }
        }
    }
});