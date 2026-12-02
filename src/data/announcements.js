// Sample announcement data for the prototype.
// This will later be loaded into localStorage in Stage 5
// so admins can add/edit/delete announcements.

const announcements = [
  {
    id: "ANN-1",
    title: "Mid-Semester Exam Schedule Released",
    description: "Check the examination portal for your updated exam timetable.",
    category: "Examination",
    date: "2026-09-20",
    priority: "High",
  },
  {
    id: "ANN-2",
    title: "Placement Drive: TCS Recruiting",
    description: "TCS will conduct a campus placement drive next week. Register at the Placement Cell.",
    category: "Placement",
    date: "2026-09-18",
    priority: "High",
  },
  {
    id: "ANN-3",
    title: "Hostel Water Supply Maintenance",
    description: "Water supply will be interrupted in Block C from 10 AM to 2 PM for maintenance.",
    category: "Hostel",
    date: "2026-09-17",
    priority: "Medium",
  },
  {
    id: "ANN-4",
    title: "Guest Lecture on AI in Healthcare",
    description: "A guest lecture will be held in the auditorium this Friday at 3 PM.",
    category: "Academic",
    date: "2026-09-15",
    priority: "Low",
  },
];

export default announcements;