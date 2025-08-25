"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function RSVPPage() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [status, setStatus] = useState("Yes");

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase.from("events").select("*").order("date", { ascending: true });
    if (error) {
      console.error("Error fetching events:", error);
    } else {
      setEvents(data);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEvent) {
      alert("Please select an event!");
      return;
    }

    const { data, error } = await supabase.from("rsvps").insert([
      {
        user_id: "35f38c24-64bc-4758-b185-be9f5aba5310", // your actual user_id
        event_id: selectedEvent,
        status: status,
      },
    ]);

    if (error) {
      console.error("Error submitting RSVP:", error);
      alert("Failed to submit RSVP. Check console for details.");
    } else {
      alert("RSVP submitted successfully!");
      // reset form
      setSelectedEvent("");
      setStatus("Yes");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>RSVP to an Event</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Select Event:
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            required
          >
            <option value="">--Select--</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title} — {event.date}
              </option>
            ))}
          </select>
        </label>
        <br /><br />
        <label>
          Status:
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
            <option value="Maybe">Maybe</option>
          </select>
        </label>
        <br /><br />
        <button type="submit">Submit RSVP</button>
      </form>
    </div>
  );
}
