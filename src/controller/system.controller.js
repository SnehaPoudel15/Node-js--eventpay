import getDateAndTime from "../services/system.services.js";


const dateTime = getDateAndTime();

export const getHealth = (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Server is healthy",
        date: dateTime,
    });
}

export const getAbout = (req, res) => {
    res.status(200).json({
        name: "Event Pay",
        about: "Event Pay is a web application that allows users to create and manage events, sell tickets, and track attendance. It provides a seamless experience for event organizers and attendees alike.",
        version: "1.0.0",
        date: dateTime,

    });
}