import { createElement } from '../render.js';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = 1440;
const MS_IN_MINUTE = 60000;

const pad = (number) => String(number).padStart(2, '0');

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const getDateLabel = (isoDate) => {
  const date = new Date(isoDate);
  return `${MONTHS[date.getMonth()]} ${pad(date.getDate())}`;
};

const getDateAttribute = (isoDate) => {
  const date = new Date(isoDate);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

const getTime = (isoDate) => {
  const date = new Date(isoDate);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const getDuration = (dateFrom, dateTo) => {
  const totalMinutes = Math.round((new Date(dateTo) - new Date(dateFrom)) / MS_IN_MINUTE);
  const days = Math.floor(totalMinutes / MINUTES_IN_DAY);
  const hours = Math.floor((totalMinutes % MINUTES_IN_DAY) / MINUTES_IN_HOUR);
  const minutes = totalMinutes % MINUTES_IN_HOUR;

  if (totalMinutes < MINUTES_IN_HOUR) {
    return `${pad(minutes)}M`;
  }
  if (totalMinutes < MINUTES_IN_DAY) {
    return `${pad(hours)}H ${pad(minutes)}M`;
  }
  return `${pad(days)}D ${pad(hours)}H ${pad(minutes)}M`;
};

const createSelectedOffersTemplate = (offers, selectedIds) =>
  offers
    .filter((offer) => selectedIds.includes(offer.id))
    .map((offer) => `
      <li class="event__offer">
        <span class="event__offer-title">${offer.title}</span>
        &plus;&euro;&nbsp;
        <span class="event__offer-price">${offer.price}</span>
      </li>`)
    .join('');

function createPointTemplate({ point, destination, offers }) {
  const { type, date_from: dateFrom, date_to: dateTo, base_price: basePrice, offers: selectedOffers, is_favorite: isFavorite } = point;
  const destinationName = destination ? destination.name : '';
  const favoriteClass = isFavorite ? 'event__favorite-btn--active' : '';

  return `<li class="trip-events__item">
    <div class="event">
      <time class="event__date" datetime="${getDateAttribute(dateFrom)}">${getDateLabel(dateFrom)}</time>
      <div class="event__type">
        <img class="event__type-icon" width="42" height="42" src="img/icons/${type}.png" alt="Event type icon">
      </div>
      <h3 class="event__title">${capitalize(type)} ${destinationName}</h3>
      <div class="event__schedule">
        <p class="event__time">
          <time class="event__start-time" datetime="${dateFrom}">${getTime(dateFrom)}</time>
          &mdash;
          <time class="event__end-time" datetime="${dateTo}">${getTime(dateTo)}</time>
        </p>
        <p class="event__duration">${getDuration(dateFrom, dateTo)}</p>
      </div>
      <p class="event__price">
        &euro;&nbsp;<span class="event__price-value">${basePrice}</span>
      </p>
      <h4 class="visually-hidden">Offers:</h4>
      <ul class="event__selected-offers">
        ${createSelectedOffersTemplate(offers, selectedOffers)}
      </ul>
      <button class="event__favorite-btn ${favoriteClass}" type="button">
        <span class="visually-hidden">Add to favorite</span>
        <svg class="event__favorite-icon" width="28" height="28" viewBox="0 0 28 28">
          <path d="M14 21l-8.22899 4.3262 1.57159-9.1631L.685209 9.67376 9.8855 8.33688 14 0l4.1145 8.33688 9.2003 1.33688-6.6574 6.48934 1.5716 9.1631L14 21z"/>
        </svg>
      </button>
      <button class="event__rollup-btn" type="button">
        <span class="visually-hidden">Open event</span>
      </button>
    </div>
  </li>`;
}

export default class PointView {
  constructor({ point, destination, offers }) {
    this.point = point;
    this.destination = destination;
    this.offers = offers;
  }

  getTemplate() {
    return createPointTemplate({
      point: this.point,
      destination: this.destination,
      offers: this.offers,
    });
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
