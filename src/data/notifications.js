// Sample notification data for the prototype.
// Full read/unread + "mark all as read" logic is built in Stage 12.

const notifications = [
  {
    id: "NTF-1",
    message: "Your complaint CMP-1001 status changed to 'In Progress'.",
    type: "Complaint Update",
    date: "2026-09-20",
    read: false,
  },
  {
    id: "NTF-2",
    message: "New announcement: Mid-Semester Exam Schedule Released.",
    type: "Announcement",
    date: "2026-09-20",
    read: false,
  },
  {
    id: "NTF-3",
    message: "You successfully registered for Annual Hackathon 2026.",
    type: "Event Registration",
    date: "2026-09-18",
    read: true,
  },
];

export default notifications;