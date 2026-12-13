import { getAllEvents, getAnEvent } from "../services/event.services.js";
import { ApiError } from "../utils/apiError.js";
const eventData = getAllEvents();
export const getEvents = (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Event Data Loaded Successfully",
        data: eventData,
    });
}

export const getEventById = (req, res) => {
    const { id } = req.params;
    res.status(200).json({
        status: "OK",
        message: "Event Data Loaded Successfully",
        data: getAnEvent(id),
    });
}

export const queryEvent = (req, res) => {
    const location = req.query.location || "";
    // const location = req.query.location;

    const date = req.query.date || "";

    if (!date) {
        throw new ApiError(400, "Date not found");
    }

    if (!location) {
        throw new ApiError(400, "Location not found");
    }
    const result = eventData.filter(event => event.location === location && event.date === date);
    res.status(200).json({
        status: "OK",
        data: result,
    });
};