import test from "node:test";
import assert from "node:assert";
import { Booking, Guest, getTopGuests } from "./challenge.js";

const date = (str) => new Date(str);

/* Run "node --test challengeOne/challenge.test.js" to execute the tests */

test("Guest.getBookingTotal should return total amount of bookings", () => {});

test("Guest.getBookingByRange should return bookings within date range", () => {});

test("getTopGuests should return top 3 guests by total booking amount", () => {});
