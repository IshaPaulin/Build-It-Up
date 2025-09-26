const router = require("express").Router();
const{
    getEvents,
    getEventById,
    createEvent,
    deleteEvent,
} = require("../controllers/events");

router.get("/events",getEvents);
router.get("/events/:id", getEventById);
router.post("/events",createEvent);
router.delete("/events/:id",deleteEvent);

module.exports =router;