import { render, createElement } from '../render.js';
import FilterView from '../view/filter-view.js';
import SortView from '../view/sort-view.js';
import EditPointView from '../view/edit-point-view.js';
import PointView from '../view/point-view.js';

export default class TripPresenter {
  filtersContainer = null;
  eventsContainer = null;
  model = null;

  constructor({ filtersContainer, eventsContainer, model }) {
    this.filtersContainer = filtersContainer;
    this.eventsContainer = eventsContainer;
    this.model = model;
  }

  init() {
    render(new FilterView(), this.filtersContainer);
    render(new SortView(), this.eventsContainer);

    const pointsListElement = createElement('<ul class="trip-events__list"></ul>');
    this.eventsContainer.appendChild(pointsListElement);

    const points = this.model.getPoints();
    const firstPoint = points[0];

    pointsListElement.appendChild(new EditPointView({
      point: firstPoint,
      destination: this.model.getDestinationById(firstPoint.destination),
      offers: this.model.getOffersByType(firstPoint.type),
      destinations: this.model.getDestinations(),
    }).getElement());

    pointsListElement.appendChild(new EditPointView({
      offers: this.model.getOffersByType('flight'),
      destinations: this.model.getDestinations(),
    }).getElement());

    for (const point of points) {
      this.renderPoint(point, pointsListElement);
    }
  }

  renderPoint(point, container) {
    const destination = this.model.getDestinationById(point.destination);
    const offersByType = this.model.getOffersByType(point.type);

    const pointView = new PointView({ point, destination, offers: offersByType });
    container.appendChild(pointView.getElement());
  }
}
