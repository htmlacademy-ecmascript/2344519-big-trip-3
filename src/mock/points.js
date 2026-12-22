import { destinations } from './destinations.js';
import { offers } from './offers.js';

const POINT_TYPES = ['taxi', 'bus', 'train', 'ship', 'drive', 'flight', 'check-in', 'sightseeing', 'restaurant'];

const getRandomInteger = (minValue, maxValue) => {
  const lower = Math.ceil(Math.min(minValue, maxValue));
  const upper = Math.floor(Math.max(minValue, maxValue));
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
};

const getRandomElement = (items) => items[getRandomInteger(0, items.length - 1)];

const generatePoint = (index) => {
  const type = getRandomElement(POINT_TYPES);

  const found = offers.find((item) => item.type === type);

  const typeOffers = found ? found.offers : [];

  const selectedOffers = typeOffers
    .filter(() => Math.random() > 0.5)
    .map((offer) => offer.id);

  const now = Date.now();
  const dateFrom = new Date(now).toISOString();
  const dateTo = new Date(now + getRandomInteger(1, 5) * 60 * 60 * 1000).toISOString();

  return {
    id: String(index),
    type,
    destination: getRandomElement(destinations).id,
    dateFrom: dateFrom,
    dateTo: dateTo,
    basePrice: getRandomInteger(2000, 9000),
    offers: selectedOffers,
    isFavorite: Math.random() > 0.5,
  };
};


export const points = Array.from({ length: 10 },(_element, index) => generatePoint(index));


