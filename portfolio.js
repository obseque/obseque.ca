document.querySelectorAll('.released-project').forEach((project) => {
    const summary = project.querySelector('summary');
    const updateExpandedState = () => {
        summary.setAttribute('aria-expanded', String(project.open));
    };

    project.addEventListener('toggle', updateExpandedState);
    updateExpandedState();
});

const lightbox = document.querySelector('#lightbox');

if (lightbox) {
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const count = lightbox.querySelector('.lightbox-count');
    const closeButton = lightbox.querySelector('.lightbox-close');
    const previousButton = lightbox.querySelector('.lightbox-previous');
    const nextButton = lightbox.querySelector('.lightbox-next');
    let activeImages = [];
    let activeIndex = 0;
    let returnFocus = null;
    let previousOverflow = '';
    let previousScrollY = 0;

    const showActiveImage = () => {
        const trigger = activeImages[activeIndex];
        const image = trigger.querySelector('img');

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        count.textContent = `Image ${activeIndex + 1} sur ${activeImages.length}`;
    };

    const openLightbox = (trigger) => {
        const project = trigger.closest('.released-project');
        activeImages = Array.from(project.querySelectorAll('.lightbox-trigger'));
        activeIndex = activeImages.indexOf(trigger);
        returnFocus = trigger;
        previousOverflow = document.body.style.overflow;
        previousScrollY = window.scrollY;

        showActiveImage();
        document.body.style.overflow = 'hidden';
        lightbox.showModal();
        closeButton.focus();
    };

    document.querySelectorAll('.lightbox-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => openLightbox(trigger));
    });

    const moveImage = (direction) => {
        activeIndex = (activeIndex + direction + activeImages.length) % activeImages.length;
        showActiveImage();
    };

    previousButton.addEventListener('click', () => moveImage(-1));
    nextButton.addEventListener('click', () => moveImage(1));
    closeButton.addEventListener('click', () => lightbox.close());

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

    lightbox.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            moveImage(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            moveImage(1);
        }
    });

    lightbox.addEventListener('close', () => {
        document.body.style.overflow = previousOverflow;
        window.scrollTo(0, previousScrollY);
        if (returnFocus && returnFocus.isConnected) {
            returnFocus.focus();
        }
    });
}
