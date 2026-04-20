export class Booking {
  date;
  amount;
  propertyName;

  constructor(date, amount, propertyName) {
    this.date = date;
    this.amount = amount;
    this.propertyName = propertyName;
  }
}

export class Guest {
  name;
  bookings;

  constructor(name, bookings) {
    this.name = name;
    this.bookings = bookings;
  }

  getBookingTotal() {}

  getBookingByRange() {}
}

export const getTopGuests = () => {};
