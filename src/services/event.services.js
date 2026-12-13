import events from "../data/events.js";

const getAllEvents = () => {
    return events;
}

const getAnEvent = (id) => {
    return events.filter((event) => event.id === parseInt(id));
}



export { getAllEvents, getAnEvent };