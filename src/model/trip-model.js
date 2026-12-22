import { points } from '../mock/points.js';
import { destinations } from '../mock/destinations.js';
import { offers } from '../mock/offers.js';

export default class TripModel {
  modelPoints = points;
  modelDestinations = destinations;
  modelOffers = offers;

  getPoints = () => this.modelPoints;
  getDestinations = () => this.modelDestinations;
  getOffers = () => this.modelOffers;

  getDestinationById(id) {
    return this.modelDestinations.find((dest) => dest.id === id);
  }

  getOffersByType(type) {
    const typeOffers = this.modelOffers.find((offer) => offer.type === type);
    return typeOffers ? typeOffers.offers : [];
  }
}
