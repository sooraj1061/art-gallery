
import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Grid,
  Paper,
  Stack,
  Button,
  Chip,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton
} from "@mui/material";

import {
  Add,
  ChevronLeft,
  ChevronRight,
  LocationOn,
  AccessTime,
  Delete,
  Edit
} from "@mui/icons-material";

import {
  addEventAPI,
  viewEventsAPI,
  editEventAPI,
  deleteEventAPI
} from "../services/apiServices";

const Calendar = () => {

  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const [currentDate, setCurrentDate] = useState(
    new Date(2026, 11, 1)
  );

  const [eventData, setEventData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    type: "",
    description: ""
  });

  // Fetch Events
  const getEvents = async () => {
    try {
      const response = await viewEventsAPI();
      setEvents(response.data || []);
    } catch (error) {
      console.log("Error fetching events:", error);
    }
  };

  useEffect(() => {
    getEvents();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value
    });
  };

  // Open Add Form
  const handleOpen = () => {
    setEventData({
      title: "",
      date: "",
      time: "",
      location: "",
      type: "",
      description: ""
    });
    setEditId(null);
    setOpen(true);
  };

  // Close Form
  const handleClose = () => {
    setOpen(false);
    setEditId(null);
  };

  // Add or Edit Event
  const handleSubmit = async () => {
    if (
      !eventData.title ||
      !eventData.date ||
      !eventData.time ||
      !eventData.location ||
      !eventData.type
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      if (editId) {
        await editEventAPI(editId, eventData);
        alert("Event updated successfully");
      } else {
        await addEventAPI(eventData);
        alert("Event added successfully");
      }

      handleClose();
      getEvents();

    } catch (error) {
      console.log("Error saving event:", error);
    }
  };

  // Delete Event
  const handleDelete = async (id) => {
    try {
      await deleteEventAPI(id);
      alert("Event deleted successfully");
      getEvents();
    } catch (error) {
      console.log("Error deleting event:", error);
    }
  };

  // Edit Event
  const handleEdit = (event) => {
    setEventData({
      title: event.title || "",
      date: event.date || "",
      time: event.time || "",
      location: event.location || "",
      type: event.type || "",
      description: event.description || ""
    });

    setEditId(event.id);
    setOpen(true);
  };

  // Calendar Details
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", {
    month: "long"
  });

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const dates = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1)
  ];

  // Previous Month
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  // Next Month
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Events for Each Date
  const getEventsForDate = (day) => {
    const dateString =
      `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    return events.filter(event => event.date === dateString);
  };

  // Summary Counts
  const totalEvents = events.length;

  const exhibitions = events.filter(
    event => event.type?.toLowerCase() === "exhibition"
  ).length;

  const workshops = events.filter(
    event => event.type?.toLowerCase() === "workshop"
  ).length;

  // Upcoming Events
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingEvents = events
    .filter(event => {
      const eventDate = new Date(`${event.date}T00:00:00`);
      return !isNaN(eventDate.getTime()) && eventDate >= today;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>

      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={4}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Exhibition Calendar
          </Typography>

          <Typography color="text.secondary" mt={1}>
            Manage your gallery exhibitions and events
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpen}
          sx={{
            bgcolor: "#7952b3",
            borderRadius: 2,
            px: 3,
            "&:hover": { bgcolor: "#603c91" }
          }}
        >
          Add Event
        </Button>
      </Stack>

      {/* Summary Cards */}
      <Grid container spacing={3} mb={4}>

        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography color="text.secondary">
              Total Events
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              {totalEvents}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography color="text.secondary">
              Exhibitions
            </Typography>
            <Typography variant="h4" fontWeight="bold" color="primary">
              {exhibitions}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography color="text.secondary">
              Workshops
            </Typography>
            <Typography variant="h4" fontWeight="bold" color="success.main">
              {workshops}
            </Typography>
          </Paper>
        </Grid>

      </Grid>

      <Grid container spacing={3}>

        {/* Calendar */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={3}
            >
              <Typography variant="h5" fontWeight="bold">
                {monthName} {year}
              </Typography>

              <Stack direction="row" spacing={1}>
                <Button variant="outlined" size="small" onClick={previousMonth}>
                  <ChevronLeft />
                </Button>

                <Button variant="outlined" size="small" onClick={nextMonth}>
                  <ChevronRight />
                </Button>
              </Stack>
            </Stack>

            {/* Calendar Days */}
            <Grid container spacing={1}>
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <Grid item xs key={day}>
                  <Typography
                    textAlign="center"
                    fontWeight="bold"
                    color="text.secondary"
                    py={1}
                  >
                    {day}
                  </Typography>
                </Grid>
              ))}

              {/* Calendar Dates */}
              {dates.map((date, index) => {
                const dayEvents = date
                  ? getEventsForDate(date)
                  : [];

                return (
                  <Grid item xs key={index}>
                    <Paper
                      elevation={0}
                      sx={{
                        minHeight: { xs: 55, sm: 85 },
                        p: 1,
                        border: "1px solid #e0e0e0",
                        borderRadius: 2,
                        textAlign: "center",
                        bgcolor: dayEvents.length ? "#f1eafa" : "white"
                      }}
                    >
                      {date && (
                        <>
                          <Typography fontWeight="medium">
                            {date}
                          </Typography>

                          {dayEvents.map(event => (
                            <Box
                              key={event.id}
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                bgcolor:
                                  event.type === "Workshop"
                                    ? "#2e7d32"
                                    : event.type === "Exhibition"
                                    ? "#7952b3"
                                    : "#1976d2",
                                display: "inline-block",
                                mx: 0.3,
                                mt: 1
                              }}
                            />
                          ))}
                        </>
                      )}
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Stack direction="row" spacing={2} flexWrap="wrap">
              <Chip label="Exhibition" color="primary" />
              <Chip label="Workshop" color="success" />
              <Chip label="Art Event" color="secondary" />
            </Stack>

          </Paper>
        </Grid>

        {/* Upcoming Events */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, borderRadius: 3, height: "100%" }}>

            <Typography variant="h5" fontWeight="bold" mb={3}>
              Upcoming Events
            </Typography>

            {upcomingEvents.length === 0 ? (
              <Typography color="text.secondary">
                No upcoming events found.
              </Typography>
            ) : (
              upcomingEvents.map(event => (
                <Box key={event.id} mb={3}>

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography fontWeight="bold">
                      {event.title}
                    </Typography>

                    <Stack direction="row">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEdit(event)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>

                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(event.id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>

                  <Stack direction="row" spacing={1} mt={1}>
                    <AccessTime fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {event.date} · {event.time}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} mt={1}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {event.location}
                    </Typography>
                  </Stack>

                  <Chip
                    label={event.type}
                    size="small"
                    color={
                      event.type === "Exhibition"
                        ? "primary"
                        : event.type === "Workshop"
                        ? "success"
                        : "secondary"
                    }
                    sx={{ mt: 1 }}
                  />

                  {event.description && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      mt={1}
                    >
                      {event.description}
                    </Typography>
                  )}

                  <Divider sx={{ mt: 2 }} />

                </Box>
              ))
            )}

          </Paper>
        </Grid>

      </Grid>

      {/* Add / Edit Event Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">

        <DialogTitle fontWeight="bold">
          {editId ? "Edit Event" : "Add New Event"}
        </DialogTitle>

        <DialogContent>

          <TextField
            fullWidth
            label="Event Title"
            name="title"
            value={eventData.title}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            type="date"
            label="Event Date"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField
            fullWidth
            type="time"
            label="Event Time"
            name="time"
            value={eventData.time}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField
            fullWidth
            label="Location"
            name="location"
            value={eventData.location}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            select
            label="Event Type"
            name="type"
            value={eventData.type}
            onChange={handleChange}
            margin="normal"
            required
          >
            <MenuItem value="Exhibition">Exhibition</MenuItem>
            <MenuItem value="Workshop">Workshop</MenuItem>
            <MenuItem value="Art Event">Art Event</MenuItem>
          </TextField>

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description"
            name="description"
            value={eventData.description}
            onChange={handleChange}
            margin="normal"
          />

        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{ bgcolor: "#7952b3" }}
          >
            {editId ? "Update Event" : "Save Event"}
          </Button>
        </DialogActions>

      </Dialog>

    </Box>
  );
};

export default Calendar;
