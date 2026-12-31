const slot = {
    doctor:"Dr Sana",
    time:"09:00",
    fee:1500,
    booked:false,
};

const{doctor, time} = slot;
console.log(doctor, time);

console.log(`${doctor} is free at ${time}`);

const feeLabel = (fee) => `Rs ${fee}`;
console.log(feeLabel(slot.fee));

const booked = {...slot, booked: true};
console.log(booked.booked, slot.booked);
