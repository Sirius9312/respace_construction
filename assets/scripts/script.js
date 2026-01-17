class RespaceConstruction {
  currentMovingWorksIndex = 0;
  endingMovingWorksIndex = [...document.querySelectorAll('[data-js-works-carousel-item]')].length - (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
  worksStartX = 0;
  worksDeltaX = 0;
  worksIsDraging = false;

  currentMovingStoriesIndex = 0;
  endingMovingStoriesIndex = [...document.querySelectorAll('[data-js-stories-carousel-item]')].length - (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth);
  storiesStartX = 0;
  storiesDeltaX = 0;
  storiesIsDraging = false;

  currentMovingReviewsIndex = 0;
  endingMovingReviewsIndex = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length - (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);
  reviewsStartX = 0;
  reviewsDeltaX = 0;
  reviewsIsDraging = false;


  isDraggingSliderBeforeAfterImage = false;

  constructor () {
    this.bindEvents();
    this.#hiddenCarouselProgressButtonsContainer();

    document.querySelector('[data-js-works-current-items-count]').innerText = this.currentMovingWorksIndex + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
    document.querySelector('[data-js-works-max-items-count]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;
    document.querySelector('[data-js-progress-line-works]').style.width = `${(document.querySelector('[data-js-progress-bar-works]').offsetWidth * (this.currentMovingWorksIndex + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-works-carousel-item]')].length}px`;

    document.querySelector('[data-js-stories-current-items-count]').innerText = this.currentMovingStoriesIndex + (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth);
    document.querySelector('[data-js-stories-max-items-count]').innerText = [...document.querySelectorAll('[data-js-stories-carousel-item]')].length;
    document.querySelector('[data-js-progress-line-stories]').style.width = `${(document.querySelector('[data-js-progress-bar-stories]').offsetWidth * (this.currentMovingStoriesIndex + (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-stories-carousel-item]')].length}px`;

    document.querySelector('[data-js-reviews-current-items-count]').innerText = this.currentMovingReviewsIndex + (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);
    document.querySelector('[data-js-reviews-max-items-count]').innerText = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length;
    document.querySelector('[data-js-progress-line-reviews]').style.width = `${(document.querySelector('[data-js-progress-bar-reviews]').offsetWidth * (this.currentMovingReviewsIndex + (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length}px`;
  }

  onMobileMedia(e) {
    if (e.matches) {
      this.#hiddenCarouselProgressButtonsContainer();
      this.#updateWorksCarousel();
      this.#updateStoriesCarousel();
      this.#updateReviewsCarousel();
    }
  }

  onTabletMedia(e) {
    if (e.matches) {
      this.#hiddenCarouselProgressButtonsContainer();
      this.#updateWorksCarousel();
      this.#updateStoriesCarousel();
      this.#updateReviewsCarousel();
    }
  }

  onDesktopMedia(e) {
    if (e.matches) {
      this.#hiddenCarouselProgressButtonsContainer();
      this.#updateWorksCarousel();
      this.#updateStoriesCarousel();
      this.#updateReviewsCarousel();
    }
  }

  onClick (e) {
    //BUTTONS OF BURGER MENU
    if (e.target.matches('[data-js-open-close-burger-menu]')) {
      document.querySelector('[data-js-page]').classList.toggle('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.toggle('page__burger-menu--is-open');
    }

    if (e.target.matches('[data-js-burger-menu-book-now]') || e.target.matches('[data-js-burger-menu-link]')) {
      document.querySelector('[data-js-page]').classList.remove('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.remove('page__burger-menu--is-open');
    }

    //BUTTONS CHOOSE SERVICE OPTION
    if (e.target.matches('[data-js-shower-option-switch-button]') && e.target.closest('[data-js-services]')) {
      if (e.target.classList.contains('button--selected-service-option')) return;

      this.#switchServiceOptions(
        e.target,
        e.target.closest('[data-js-services]').querySelector('[data-js-bathtub-option-switch-button]'),
        e.target.closest('[data-js-services]').querySelector('[data-js-bathtub-option-cards]'),
        e.target.closest('[data-js-services]').querySelector('[data-js-shower-option-cards]')
      );
    }

    if (e.target.matches('[data-js-bathtub-option-switch-button]') && e.target.closest('[data-js-services]')) {
      if (e.target.classList.contains('button--selected-service-option')) return;

      this.#switchServiceOptions(
        e.target,
        e.target.closest('[data-js-services]').querySelector('[data-js-shower-option-switch-button]'),
        e.target.closest('[data-js-services]').querySelector('[data-js-shower-option-cards]'),
        e.target.closest('[data-js-services]').querySelector('[data-js-bathtub-option-cards]')
      );
    }

    //WORKS CAROUSEL BUTTONS
    if ((e.target.matches('[data-js-left-works-carousel-button]') || e.target.matches('[data-js-left-works-carousel-icon]')) && e.target.closest('[data-js-works]')) {
      if (this.currentMovingWorksIndex === 0) return;

      this.currentMovingWorksIndex--;

      e.target.closest('[data-js-works]').querySelector('[data-js-works-current-items-count]').innerText = this.currentMovingWorksIndex + (e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-frame]').offsetWidth / e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth);
      e.target.closest('[data-js-works]').querySelector('[data-js-works-max-items-count]').innerText = [...e.target.closest('[data-js-works]').querySelectorAll('[data-js-works-carousel-item]')].length;
      e.target.closest('[data-js-works]').querySelector('[data-js-progress-line-works]').style.width = `${(e.target.closest('[data-js-works]').querySelector('[data-js-progress-bar-works]').offsetWidth * (this.currentMovingWorksIndex + (e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-frame]').offsetWidth / e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth))) / [...e.target.closest('[data-js-works]').querySelectorAll('[data-js-works-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-list]'),
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentMovingWorksIndex,
      );
    }

    if ((e.target.matches('[data-js-right-works-carousel-button]') || e.target.matches('[data-js-right-works-carousel-icon]')) && e.target.closest('[data-js-works]')) {
      if (this.currentMovingWorksIndex === this.endingMovingWorksIndex) return;

      this.currentMovingWorksIndex++;

      e.target.closest('[data-js-works]').querySelector('[data-js-works-current-items-count]').innerText = this.currentMovingWorksIndex + (e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-frame]').offsetWidth / e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth);
      e.target.closest('[data-js-works]').querySelector('[data-js-works-max-items-count]').innerText = [...e.target.closest('[data-js-works]').querySelectorAll('[data-js-works-carousel-item]')].length;
      e.target.closest('[data-js-works]').querySelector('[data-js-progress-line-works]').style.width = `${(e.target.closest('[data-js-works]').querySelector('[data-js-progress-bar-works]').offsetWidth * (this.currentMovingWorksIndex + (e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-frame]').offsetWidth / e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth))) / [...e.target.closest('[data-js-works]').querySelectorAll('[data-js-works-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-list]'),
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentMovingWorksIndex,
      );
    }

    //STORIES CAROUSEL BUTTONS
    if ((e.target.matches('[data-js-left-stories-carousel-button]') || e.target.matches('[data-js-left-stories-carousel-icon]')) && e.target.closest('[data-js-stories]')) {
      if (this.currentMovingStoriesIndex === 0) return;

      this.currentMovingStoriesIndex--;

      e.target.closest('[data-js-stories]').querySelector('[data-js-stories-current-items-count]').innerText = this.currentMovingStoriesIndex + (e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-frame]').offsetWidth / e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-item]').offsetWidth);
      e.target.closest('[data-js-stories]').querySelector('[data-js-stories-max-items-count]').innerText = [...e.target.closest('[data-js-stories]').querySelectorAll('[data-js-stories-carousel-item]')].length;
      e.target.closest('[data-js-stories]').querySelector('[data-js-progress-line-stories]').style.width = `${(e.target.closest('[data-js-stories]').querySelector('[data-js-progress-bar-stories]').offsetWidth * (this.currentMovingStoriesIndex + (e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-frame]').offsetWidth / e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-item]').offsetWidth))) / [...e.target.closest('[data-js-stories]').querySelectorAll('[data-js-stories-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-list]'),
        e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-item]').offsetWidth,
        this.currentMovingStoriesIndex,
      );
    }

    if ((e.target.matches('[data-js-right-stories-carousel-button]') || e.target.matches('[data-js-right-stories-carousel-icon]')) && e.target.closest('[data-js-stories]')) {
      if (this.currentMovingStoriesIndex === this.endingMovingStoriesIndex) return;

      this.currentMovingStoriesIndex++;

      e.target.closest('[data-js-stories]').querySelector('[data-js-stories-current-items-count]').innerText = this.currentMovingStoriesIndex + (e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-frame]').offsetWidth / e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-item]').offsetWidth);
      e.target.closest('[data-js-stories]').querySelector('[data-js-stories-max-items-count]').innerText = [...e.target.closest('[data-js-stories]').querySelectorAll('[data-js-stories-carousel-item]')].length;
      e.target.closest('[data-js-stories]').querySelector('[data-js-progress-line-stories]').style.width = `${(e.target.closest('[data-js-stories]').querySelector('[data-js-progress-bar-stories]').offsetWidth * (this.currentMovingStoriesIndex + (e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-frame]').offsetWidth / e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-item]').offsetWidth))) / [...e.target.closest('[data-js-stories]').querySelectorAll('[data-js-stories-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-list]'),
        e.target.closest('[data-js-stories]').querySelector('[data-js-stories-carousel-item]').offsetWidth,
        this.currentMovingStoriesIndex,
      );
    }

    //REVIEWS CAROUSEL BUTTONS
    if ((e.target.matches('[data-js-left-reviews-carousel-button]') || e.target.matches('[data-js-left-reviews-carousel-icon]')) && e.target.closest('[data-js-reviews]')) {
      if (this.currentMovingReviewsIndex === 0) return;

      this.currentMovingReviewsIndex--;

      e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-current-items-count]').innerText = this.currentMovingReviewsIndex + (e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-frame]').offsetWidth / e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth);
      e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-max-items-count]').innerText = [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-reviews-carousel-item]')].length;
      e.target.closest('[data-js-reviews]').querySelector('[data-js-progress-line-reviews]').style.width = `${(e.target.closest('[data-js-reviews]').querySelector('[data-js-progress-bar-reviews]').offsetWidth * (this.currentMovingReviewsIndex + (e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-frame]').offsetWidth / e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth))) / [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-reviews-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentMovingReviewsIndex,
      );
    }

    if ((e.target.matches('[data-js-right-reviews-carousel-button]') || e.target.matches('[data-js-right-reviews-carousel-icon]')) && e.target.closest('[data-js-reviews]')) {
      if (this.currentMovingReviewsIndex === this.endingMovingReviewsIndex) return;

      this.currentMovingReviewsIndex++;

      e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-current-items-count]').innerText = this.currentMovingReviewsIndex + (e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-frame]').offsetWidth / e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth);
      e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-max-items-count]').innerText = [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-reviews-carousel-item]')].length;
      e.target.closest('[data-js-reviews]').querySelector('[data-js-progress-line-reviews]').style.width = `${(e.target.closest('[data-js-reviews]').querySelector('[data-js-progress-bar-reviews]').offsetWidth * (this.currentMovingReviewsIndex + (e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-frame]').offsetWidth / e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth))) / [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-reviews-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentMovingReviewsIndex,
      );
    }
  }

  onTouchStart(e) {
    if (e.target.closest('[data-js-works-carousel-list]')) {
      e.stopPropagation();

      this.worksStartX = e.touches[0].clientX;
      this.worksIsDraging = true;
      e.target.closest('[data-js-works-carousel-list]').style.transition = 'none';
    }

    if (e.target.closest('[data-js-stories-carousel-list]')) {
      this.storiesStartX = e.touches[0].clientX;
      this.storiesIsDraging = true;
      e.target.closest('[data-js-stories-carousel-list]').style.transition = 'none';
    }

    if (e.target.closest('[data-js-reviews-carousel-list]')) {
      this.reviewsStartX = e.touches[0].clientX;
      this.reviewsIsDraging = true;
      e.target.closest('[data-js-reviews-carousel-list]').style.transition = 'none';
    }
  }

  onTouchMove(e) {
    if (e.target.closest('[data-js-works-carousel-list]')) {
      e.stopPropagation();

      if (!this.worksIsDraging) return;

      let moveX = e.touches[0].clientX;
      this.worksDeltaX = moveX - this.worksStartX;

      let translate = -this.currentMovingWorksIndex * e.target.closest('[data-js-works-carousel-list]').querySelector('[data-js-works-carousel-item]').offsetWidth + this.worksDeltaX;

      e.target.closest('[data-js-works-carousel-list]').style.transform = `translateX(${translate}px)`;
    }

    if (e.target.closest('[data-js-stories-carousel-list]')) {
      if (!this.storiesIsDraging) return;

      let moveX = e.touches[0].clientX;
      this.storiesDeltaX = moveX - this.storiesStartX;

      let translate = -this.currentMovingStoriesIndex * e.target.closest('[data-js-stories-carousel-list]').querySelector('[data-js-stories-carousel-item]').offsetWidth + this.storiesDeltaX;

      e.target.closest('[data-js-stories-carousel-list]').style.transform = `translateX(${translate}px)`;
    }

    if (e.target.closest('[data-js-reviews-carousel-list]')) {
      if (!this.reviewsIsDraging) return;

      let moveX = e.touches[0].clientX;
      this.reviewsDeltaX = moveX - this.reviewsStartX;

      let translate = -this.currentMovingReviewsIndex * e.target.closest('[data-js-reviews-carousel-list]').querySelector('[data-js-reviews-carousel-item]').offsetWidth + this.reviewsDeltaX;

      e.target.closest('[data-js-reviews-carousel-list]').style.transform = `translateX(${translate}px)`;
    }
  }

  onTouchEnd(e) {
    if (e.target.closest('[data-js-works-carousel-list]')) {
      e.stopPropagation();

      this.worksIsDraging = false;
      e.target.closest('[data-js-works-carousel-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.worksDeltaX) > 50) {
        if (this.worksDeltaX < 0 && this.currentMovingWorksIndex < this.endingMovingWorksIndex) {
          this.currentMovingWorksIndex++;
        }

        if (this.worksDeltaX > 0 && this.currentMovingWorksIndex > 0) {
          this.currentMovingWorksIndex--;
        }
      }

      document.querySelector('[data-js-works-current-items-count]').innerText = this.currentMovingWorksIndex + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
      document.querySelector('[data-js-works-max-items-count]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;
      document.querySelector('[data-js-progress-line-works]').style.width = `${(document.querySelector('[data-js-progress-bar-works]').offsetWidth * (this.currentMovingWorksIndex + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-works-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-works-carousel-list]'),
        e.target.closest('[data-js-works-carousel-list]').querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentMovingWorksIndex,
      );
    }

    if (e.target.closest('[data-js-stories-carousel-list]')) {
      this.storiesIsDraging = false;
      e.target.closest('[data-js-stories-carousel-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.storiesDeltaX) > 50) {
        if (this.storiesDeltaX < 0 && this.currentMovingStoriesIndex < this.endingMovingStoriesIndex) {
          this.currentMovingStoriesIndex++;
        }

        if (this.storiesDeltaX > 0 && this.currentMovingStoriesIndex > 0) {
          this.currentMovingStoriesIndex--;
        }
      }

      document.querySelector('[data-js-stories-current-items-count]').innerText = this.currentMovingStoriesIndex + (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth);
      document.querySelector('[data-js-stories-max-items-count]').innerText = [...document.querySelectorAll('[data-js-stories-carousel-item]')].length;
      document.querySelector('[data-js-progress-line-stories]').style.width = `${(document.querySelector('[data-js-progress-bar-stories]').offsetWidth * (this.currentMovingStoriesIndex + (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-stories-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-stories-carousel-list]'),
        e.target.closest('[data-js-stories-carousel-list]').querySelector('[data-js-stories-carousel-item]').offsetWidth,
        this.currentMovingStoriesIndex,
      );
    }

    if (e.target.closest('[data-js-reviews-carousel-list]')) {
      this.reviewsIsDraging = false;
      e.target.closest('[data-js-reviews-carousel-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.reviewsDeltaX) > 50) {
        if (this.reviewsDeltaX < 0 && this.currentMovingReviewsIndex < this.endingMovingReviewsIndex) {
          this.currentMovingReviewsIndex++;
        }

        if (this.reviewsDeltaX > 0 && this.currentMovingReviewsIndex > 0) {
          this.currentMovingReviewsIndex--;
        }
      }

      document.querySelector('[data-js-reviews-current-items-count]').innerText = this.currentMovingReviewsIndex + (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);
      document.querySelector('[data-js-reviews-max-items-count]').innerText = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length;
      document.querySelector('[data-js-progress-line-reviews]').style.width = `${(document.querySelector('[data-js-progress-bar-reviews]').offsetWidth * (this.currentMovingReviewsIndex + (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length}px`;

      this.#moveCarousel(
        e.target.closest('[data-js-reviews-carousel-list]'),
        e.target.closest('[data-js-reviews-carousel-list]').querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentMovingReviewsIndex,
      );
    }
  }

  //#region Methods
    #switchServiceOptions (firstButton, secondButton, firstOption, secondOption) {
      firstButton.classList.remove('button--not-selected-service-option');
      firstButton.classList.add('button--selected-service-option');

      secondButton.classList.remove('button--selected-service-option');
      secondButton.classList.add('button--not-selected-service-option');

      firstOption.classList.remove('services__option-cards-container--open');
      secondOption.classList.add('services__option-cards-container--open');
    }

    #hiddenCarouselProgressButtonsContainer () {
      if ([...document.querySelectorAll('[data-js-works-carousel-item]')].length <= (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth)) {
        document.querySelector('[data-js-works-progress-buttons-container]').classList.add('carousel-progressbar-buttons-container--hidden');
      } else {
        document.querySelector('[data-js-works-progress-buttons-container]').classList.remove('carousel-progressbar-buttons-container--hidden');
      }

      if ([...document.querySelectorAll('[data-js-stories-carousel-item]')].length <= (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth)) {
        document.querySelector('[data-js-stories-progress-buttons-container]').classList.add('carousel-progressbar-buttons-container--hidden');
      } else {
        document.querySelector('[data-js-stories-progress-buttons-container]').classList.remove('carousel-progressbar-buttons-container--hidden');
      }

      if ([...document.querySelectorAll('[data-js-reviews-carousel-item]')].length <= (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth)) {
        document.querySelector('[data-js-reviews-progress-buttons-container]').classList.add('carousel-progressbar-buttons-container--hidden');
      } else {
        document.querySelector('[data-js-reviews-progress-buttons-container]').classList.remove('carousel-progressbar-buttons-container--hidden');
      }
    }

    #updateWorksCarousel () {
      this.currentMovingWorksIndex = 0;
      this.endingMovingWorksIndex = [...document.querySelectorAll('[data-js-works-carousel-item]')].length - (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);

      document.querySelector('[data-js-works-current-items-count]').innerText = this.currentMovingWorksIndex + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
      document.querySelector('[data-js-works-max-items-count]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;
      document.querySelector('[data-js-progress-line-works]').style.width = `${(document.querySelector('[data-js-progress-bar-works]').offsetWidth * (this.currentMovingWorksIndex + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-works-carousel-item]')].length}px`;

      this.#moveCarousel(
        document.querySelector('[data-js-works-carousel-list]'),
        document.querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentMovingWorksIndex,
      );
    }

    #updateStoriesCarousel() {
      this.currentMovingStoriesIndex = 0;
      this.endingMovingStoriesIndex = [...document.querySelectorAll('[data-js-stories-carousel-item]')].length - (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth);

      document.querySelector('[data-js-stories-current-items-count]').innerText = this.currentMovingStoriesIndex + (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth);
      document.querySelector('[data-js-stories-max-items-count]').innerText = [...document.querySelectorAll('[data-js-stories-carousel-item]')].length;
      document.querySelector('[data-js-progress-line-stories]').style.width = `${(document.querySelector('[data-js-progress-bar-stories]').offsetWidth * (this.currentMovingStoriesIndex + (document.querySelector('[data-js-stories-carousel-frame]').offsetWidth / document.querySelector('[data-js-stories-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-stories-carousel-item]')].length}px`;

      this.#moveCarousel(
        document.querySelector('[data-js-stories-carousel-list]'),
        document.querySelector('[data-js-stories-carousel-item]').offsetWidth,
        this.currentMovingStoriesIndex,
      );
    }

    #updateReviewsCarousel() {
      this.currentMovingReviewsIndex = 0;
      this.endingMovingReviewsIndex = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length - (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);

      document.querySelector('[data-js-reviews-current-items-count]').innerText = this.currentMovingReviewsIndex + (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);
      document.querySelector('[data-js-reviews-max-items-count]').innerText = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length;
      document.querySelector('[data-js-progress-line-reviews]').style.width = `${(document.querySelector('[data-js-progress-bar-reviews]').offsetWidth * (this.currentMovingReviewsIndex + (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth))) / [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length}px`;

      this.#moveCarousel(
        document.querySelector('[data-js-reviews-carousel-list]'),
        document.querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentMovingReviewsIndex,
      );
    }

    #moveCarousel(list, itemWidth, currentIndex) {
      list.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    }
  //#endregion

  bindEvents () {
    document.addEventListener('click', (e) => this.onClick(e));

    ['pointerdown', 'pointermove', 'pointerup', 'touchstart', 'touchmove', 'touchend'].forEach(event => {
      [...document.querySelectorAll('[data-js-sliding-two-images-button]')].forEach(sliderButton => {
        sliderButton.addEventListener(event, (e) => {
          e.stopPropagation();
          e.preventDefault();

          if (event === 'pointerdown') {
            this.isDraggingSliderBeforeAfterImage = true;
          }

          if (this.isDraggingSliderBeforeAfterImage && event === 'pointermove') {
            let postitionSlider = 0;

            if ((e.clientX - e.target.closest('[data-js-work-card]').getBoundingClientRect().left) < 1) {
              postitionSlider = 0;

              this.isDraggingSliderBeforeAfterImage = false;

              return;
            }

            if ((e.clientX - e.target.closest('[data-js-work-card]').getBoundingClientRect().left) >= e.target.closest('[data-js-work-card]').offsetWidth) {
              postitionSlider = e.target.closest('[data-js-work-card]').offsetWidth;

              this.isDraggingSliderBeforeAfterImage = false;

              return;
            }

            postitionSlider = e.clientX - e.target.closest('[data-js-work-card]').getBoundingClientRect().left;

            e.target.closest('[data-js-work-card]').querySelector('[data-js-sliding-image]').style.width = `${e.clientX - e.target.closest('[data-js-work-card]').getBoundingClientRect().left}px`;
          }

          if (event === 'pointerup') {
            this.isDraggingSliderBeforeAfterImage = false;
          }
        });
      })
    });

    document.addEventListener('touchstart', (e) => this.onTouchStart(e), {passive: false});
    document.addEventListener('touchmove', (e) => this.onTouchMove(e), {passive: false});
    document.addEventListener('touchend', (e) => this.onTouchEnd(e), {passive: false});

    window.matchMedia('(min-width: 490px) and (max-width: 959px)').addEventListener('change', (e) => this.onMobileMedia(e));
    window.matchMedia('(min-width: 960px) and (max-width: 1439px)').addEventListener('change', (e) => this.onTabletMedia(e));
    window.matchMedia('(min-width: 1440px)').addEventListener('change', (e) => this.onDesktopMedia(e));
  }
}

new RespaceConstruction();