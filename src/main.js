import TripPresenter from './presenter/trip-presenter.js';

const tripPresenter = new TripPresenter({
  filtersContainer: document.querySelector('.trip-controls__filters'),
  eventsContainer: document.querySelector('.trip-events'),
});

tripPresenter.init();
