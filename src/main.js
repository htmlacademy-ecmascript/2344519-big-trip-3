import TripPresenter from './presenter/trip-presenter.js';
import TripModel from './model/trip-model.js';

const tripModel = new TripModel();

const tripPresenter = new TripPresenter({
  filtersContainer: document.querySelector('.trip-controls__filters'),
  eventsContainer: document.querySelector('.trip-events'),
  model: tripModel,
});

tripPresenter.init();
