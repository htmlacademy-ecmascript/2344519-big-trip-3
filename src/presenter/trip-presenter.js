import { render, createElement } from '../render.js';
import FilterView from '../view/filter-view.js';
import SortView from '../view/sort-view.js';
import EditPointView from '../view/edit-point-view.js';
import NewPointView from '../view/new-point-view.js';
import PointView from '../view/point-view.js';


export default class TripPresenter {
  filtersContainer = null;
  eventsContainer = null;

  constructor({ filtersContainer, eventsContainer }) {
    this.filtersContainer = filtersContainer;
    this.eventsContainer = eventsContainer;
  }

  init() {
    render(new FilterView(), this.filtersContainer);
    render(new SortView(), this.eventsContainer);

    const pointsListElement = createElement('<ul class="trip-events__list"></ul>');
    this.eventsContainer.appendChild(pointsListElement);

    pointsListElement.appendChild(new EditPointView().getElement());
    pointsListElement.appendChild(new NewPointView().getElement());

    for (let i = 0; i < 3; i++) {
      pointsListElement.appendChild(new PointView().getElement());
    }
  }
}
