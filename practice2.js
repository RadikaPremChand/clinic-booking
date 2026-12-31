import { slots } from "./slots.js";

//1

const labels = slots.map(
    (slot) =>
`${slot.doctor} at ${slot.time}`
);
console.log(labels.length);

//2

const booked = slots.filter(
(slot) => slot.booked === true
);
console.log(booked.length);

//3

const cheapSlotIds = slots
    .filter((slots) => slots.fee < 1500)
    .map((slots) => slots.id);
console.log(cheapSlotIds);

//4

const slot = slots.find(
    (s) => s.id === 4
);
console.log(slot.doctor);

//5

const tuesdayLabels = slots
    .filter((slot) => slot.day === "Tue")
    .map((slot) => `"${slot.doctor}, ${slot.time}"`);
console.log(...tuesdayLabels);

//6

const totalBookedFee = slots
.filter((slot) => slot.booked === true)
.reduce((total, slot) => total + slot.fee, 0);
console.log(totalBookedFee);