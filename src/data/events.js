// Sample event data for the prototype.
// Full registration/cancellation logic is built in Stage 6.

const events = [
  {
    id: "EVT-1",
    name: "Annual Hackathon 2026",
    date: "2026-10-05",
    time: "09:00 AM",
    location: "Innovation Lab",
    description: "24-hour hackathon open to all departments.",
    organizer: "CSE Department",
    category: "Hackathon",
    registered: true,
  },
  {
    id: "EVT-2",
    name: "Cultural Fest - Rhythm 2026",
    date: "2026-10-12",
    time: "05:00 PM",
    location: "Main Auditorium",
    description: "Annual cultural fest with music, dance, and drama performances.",
    organizer: "Student Council",
    category: "Cultural",
    registered: false,
  },
  {
    id: "EVT-3",
    name: "Resume Building Workshop",
    date: "2026-10-02",
    time: "11:00 AM",
    location: "Seminar Hall 2",
    description: "Learn how to build an ATS-friendly resume for placements.",
    organizer: "Placement Cell",
    category: "Workshop",
    registered: true,
  },
];

export default events;