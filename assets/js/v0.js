function setDepth(swiper) {
    const { slides, progress, activeIndex, previousIndex } = swiper;
    const totalSlides = slides.length;
    const activeProgress = progress * (totalSlides - 1);

    for (let i = 0; i < totalSlides; i++) {
        const slideEl = slides[i];
        const slideOffset = i - activeProgress;
        const zIndex = Math.round(totalSlides - Math.abs(slideOffset));

        // Set translateZ immediately for smooth transitions
        // slideEl.style.setProperty('--_translateZ', `${Math.abs(slideOffset) * -100}px`);
        // slideEl.style.zIndex = zIndex;
        setTimeout(() => {
            slideEl.style.setProperty('--_translateZ', `${Math.abs(slideOffset) * -40}px`);
            slideEl.style.zIndex = zIndex;
        }, swiper.params.speed / 2);
    }
}

new Swiper('[data-swiper="preview"]', {
    loop: true,
    slidesPerView: 1,
    speed: 1000,
    virtualTranslate: true,
    watchSlidesProgress: true,
    grabCursor: true,
    followFinger: false,
    preventInteractionOnTransition: true,
    longSwipes: false,
    pagination: {
        el: '[data-swiper-pagination="preview"]',
        clickable: true,
    },
    on: {
        init: function (swiper) {
            swiper.el.style.setProperty('--_duration', `${swiper.params.speed}ms`);
            setDepth(swiper);
        },
        setTranslate: setDepth,
        slideChange: function () {
            this.pagination.update();
        },
        transitionStart: function () {
            const swiper = this;

            setTimeout(() => {
                swiper.transitionEnd();
            }, swiper.params.speed);
        },
        transitionEnd() {
            this.animating = false;
        }
    },
})