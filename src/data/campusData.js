// Sample campus navigation data for the prototype.
// gridColumn/gridRow place each building on a simple visual map
// (an 8-column x 5-row grid). This is a simplified, non-GPS map -
// good enough for a fictional campus with no real coordinates.

const campusData = [
  {
    id: "NAV-1",
    name: "Main Gate",
    gridColumn: 4,
    gridRow: 5,
    directions: "Starting point. All directions below begin from here.",
  },
  {
    id: "NAV-2",
    name: "Central Library",
    gridColumn: 2,
    gridRow: 2,
    directions:
      "From Main Gate, walk straight ahead past the Admin Block, then turn left. The library is the large building near the Academic Block.",
    facilityId: "FAC-1",
  },
  {
    id: "NAV-3",
    name: "CSE Department",
    gridColumn: 5,
    gridRow: 1,
    directions:
      "From Main Gate, walk straight past Admin Block, then turn right at the courtyard. CSE Department is on the 2nd floor of Block B.",
    facilityId: "FAC-2",
  },
  {
    id: "NAV-4",
    name: "Computer Lab",
    gridColumn: 5,
    gridRow: 2,
    directions:
      "Same direction as CSE Department (Block B), but stay on the ground floor instead of going upstairs.",
    facilityId: "FAC-3",
  },
  {
    id: "NAV-5",
    name: "Main Auditorium",
    gridColumn: 4,
    gridRow: 3,
    directions:
      "From Main Gate, walk straight ahead. The Auditorium is the large building just past the Admin Block, on your right.",
    facilityId: "FAC-4",
  },
  {
    id: "NAV-6",
    name: "Canteen",
    gridColumn: 1,
    gridRow: 4,
    directions:
      "From Main Gate, walk straight, then turn left before reaching Admin Block. Canteen is near Hostel Block A.",
    facilityId: "FAC-5",
  },
  {
    id: "NAV-7",
    name: "Hostel Block C",
    gridColumn: 7,
    gridRow: 4,
    directions:
      "From Main Gate, walk straight past Admin Block, then continue right toward East Campus. Hostel Block C is at the far end.",
    facilityId: "FAC-6",
  },
  {
    id: "NAV-8",
    name: "Medical Centre",
    gridColumn: 3,
    gridRow: 5,
    directions:
      "Right next to Main Gate, on your right as you enter campus.",
    facilityId: "FAC-7",
  },
  {
    id: "NAV-9",
    name: "Administrative Office",
    gridColumn: 4,
    gridRow: 4,
    directions:
      "From Main Gate, walk straight ahead. Admin Block is the first large building you reach.",
    facilityId: "FAC-8",
  },
  {
    id: "NAV-10",
    name: "Placement Cell",
    gridColumn: 4,
    gridRow: 4,
    directions:
      "Inside the Admin Block, 1st floor. Same building as the Administrative Office.",
    facilityId: "FAC-9",
  },
  {
    id: "NAV-11",
    name: "Sports Ground",
    gridColumn: 2,
    gridRow: 5,
    directions:
      "From Main Gate, turn left immediately and walk toward South Campus. The ground is open and visible from the path.",
    facilityId: "FAC-10",
  },
  {
    id: "NAV-12",
    name: "Innovation Lab",
    gridColumn: 6,
    gridRow: 1,
    directions:
      "From Main Gate, walk straight past Admin Block, turn right, then continue to Block D. Innovation Lab is on the 3rd floor.",
    facilityId: "FAC-12",
  },
];

export default campusData;