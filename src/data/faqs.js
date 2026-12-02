// Sample FAQ data. The Smart Campus Assistant (assistantEngine.js)
// uses this same data as its knowledge base, so adding an FAQ here
// automatically teaches the assistant a new answer too.

const faqs = [
  {
    id: "FAQ-1",
    question: "Where is the library?",
    answer: "The Central Library is located near the main academic block. It's open 8:00 AM to 8:00 PM, Monday to Saturday.",
    category: "Facilities",
    keywords: ["library", "books", "study room", "reading"],
  },
  {
    id: "FAQ-2",
    question: "How can I report a hostel problem?",
    answer: "Go to Complaints → New Complaint and select 'Hostel Issue' as the category. You'll get a complaint ID to track its status.",
    category: "Complaints",
    keywords: ["hostel", "report", "problem", "complaint", "issue"],
  },
  {
    id: "FAQ-3",
    question: "Where is the placement cell?",
    answer: "The Placement Cell is located in the Administration Block, 1st Floor. Contact placements@campus.edu or Ext. 175.",
    category: "Placements",
    keywords: ["placement", "placements", "career", "internship", "job"],
  },
  {
    id: "FAQ-4",
    question: "How do I register for an event?",
    answer: "Open the Events page, find the event you're interested in, and click 'Register'. You can cancel anytime before the event.",
    category: "Events",
    keywords: ["event", "register", "registration", "cancel"],
  },
  {
    id: "FAQ-5",
    question: "What are the library hours?",
    answer: "The Central Library is open 8:00 AM to 8:00 PM, Monday through Saturday.",
    category: "Facilities",
    keywords: ["library hours", "timing", "open", "close", "library"],
  },
  {
    id: "FAQ-6",
    question: "How do I submit a complaint?",
    answer: "Go to the Complaints page and click '+ New Complaint'. Fill in the title, category, description, location, and priority, then submit. You'll receive a complaint ID like CMP-1004 to track it.",
    category: "Complaints",
    keywords: ["complaint", "submit", "issue", "problem", "request"],
  },
  {
    id: "FAQ-7",
    question: "How do I track my complaint status?",
    answer: "Your complaint status is visible on the Complaints page next to your complaint. Statuses move from Submitted → Under Review → Assigned → In Progress → Resolved → Closed.",
    category: "Complaints",
    keywords: ["track", "status", "complaint id", "progress"],
  },
  {
    id: "FAQ-8",
    question: "Where can I find campus facilities?",
    answer: "Open the Facilities page to search and filter all campus facilities including labs, canteen, hostel, medical centre, and more.",
    category: "Facilities",
    keywords: ["facility", "facilities", "canteen", "lab", "medical", "hostel"],
  },
  {
    id: "FAQ-9",
    question: "How do I give feedback?",
    answer: "Go to the Feedback page, choose a service, give it a star rating, and write your comments. Your feedback helps improve campus services.",
    category: "Feedback",
    keywords: ["feedback", "rating", "review", "suggest"],
  },
  {
    id: "FAQ-10",
    question: "How do I check notifications?",
    answer: "Open the Notifications page to see updates about your complaints, new announcements, and event registrations. Use 'Mark all as read' to clear them.",
    category: "General",
    keywords: ["notification", "notifications", "alerts", "updates"],
  },
];

export default faqs;