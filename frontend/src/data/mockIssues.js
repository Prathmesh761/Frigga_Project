// Seed data used the first time the app runs. After that, issues created by the
// user (and any status changes) are persisted in localStorage and this list is
// only used when no saved data exists yet.
export const CATEGORIES = [
  'Infrastructure',
  'Electricity',
  'Wi-Fi',
  'Cleanliness',
  'Water',
  'Classroom',
  'Laboratory',
  'Other',
];

export const STATUSES = ['Pending', 'In Progress', 'Resolved'];

export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(10, 30, 0, 0);
  return date.toISOString();
};

export const seedIssues = [
  {
    id: 'iss-001',
    title: 'Projector not working in Room 204',
    description:
      'The projector in lecture hall 204 has been out of order for three days. ' +
      'The power indicator blinks orange and no image is displayed. Classes are ' +
      'being shifted to other rooms, which is disrupting the timetable.',
    category: 'Classroom',
    location: 'Science Block, Room 204',
    severity: 'High',
    status: 'In Progress',
    createdAt: daysAgo(6),
    reporterName: 'Aarav Sharma',
    reporterEmail: 'aarav.sharma@college.edu',
    upvotes: ['stu-104', 'stu-118', 'stu-207', 'stu-233', 'stu-150', 'stu-189', 'stu-112'],
    updates: [
      { at: daysAgo(5), note: 'Complaint forwarded to the estate department.' },
      { at: daysAgo(2), note: 'Technician inspected the unit; a replacement lamp has been ordered.' },
    ],
  },
  {
    id: 'iss-002',
    title: 'Wi-Fi keeps disconnecting on the second floor',
    access_read_more: undefined,
    description:
      'The Wi-Fi network on the second floor of the library drops every few ' +
      'minutes. Downloads stall and video lectures keep buffering. The issue is ' +
      'worse during afternoon hours when the floor is full.',
    category: 'Wi-Fi',
    location: 'Central Library, 2nd Floor',
    severity: 'Medium',
    status: 'Pending',
    createdAt: daysAgo(3),
    reporterName: 'Priya Nair',
    reporterEmail: 'priya.nair@college.edu',
    upvotes: ['stu-101', 'stu-115', 'stu-142', 'stu-176', 'stu-198', 'stu-221'],
    updates: [],
  },
  {
    id: 'iss-003',
    title: 'Water leakage near the canteen entrance',
    description:
      'A pipe seems to have burst near the main canteen entrance. Water has been ' +
      'collecting on the walking path since morning and the area has become ' +
      'slippery. Several students have already slipped here.',
    category: 'Water',
    location: 'Main Canteen, Entrance Path',
    severity: 'High',
    status: 'Pending',
    createdAt: daysAgo(0.5),
    reporterName: 'Rohan Mehta',
    reporterEmail: 'rohan.mehta@college.edu',
    upvotes: ['stu-130', 'stu-144', 'stu-159', 'stu-201', 'stu-232', 'stu-108', 'stu-155', 'stu-171'],
    updates: [],
  },
  {
    id: 'iss-004',
    title: 'Damaged benches in the garden behind Block C',
    description:
      'Three of the benches in the garden behind Block C have broken slats and ' +
      'protruding nails. Students cannot use them and there is a risk of injury.',
    category: 'Infrastructure',
    location: 'Garden behind Block C',
    severity: 'Low',
    status: 'Pending',
    createdAt: daysAgo(9),
    reporterName: 'Sneha Kulkarni',
    reporterEmail: 'sneha.kulkarni@college.edu',
    upvotes: ['stu-119', 'stu-137'],
    updates: [],
  },
  {
    id: 'iss-005',
    title: 'Frequent power cuts in Lab 3',
    description:
      'The power supply in Computer Lab 3 trips every 15-20 minutes. Ongoing lab ' +
      'sessions lose unsaved work when the machines shut down abruptly. The UPS ' +
      'does not seem to be kicking in.',
    category: 'Electricity',
    location: 'IT Block, Computer Lab 3',
    severity: 'High',
    status: 'In Progress',
    createdAt: daysAgo(4),
    reporterName: 'Aarav Sharma',
    reporterEmail: 'aarav.sharma@college.edu',
    upvotes: ['stu-126', 'stu-148', 'stu-163', 'stu-180', 'stu-195'],
    updates: [
      { at: daysAgo(3), note: 'Electrician visited; faulty breaker suspected. Parts ordered.' },
    ],
  },
  {
    id: 'iss-006',
    title: 'Washrooms on floor 3 are unclean',
    description:
      'The washrooms on the third floor have not been cleaned since last week. ' +
      'The floor is wet, bins are overflowing and there is a persistent bad smell ' +
      'in the corridor.',
    category: 'Cleanliness',
    location: 'Academic Block A, 3rd Floor',
    severity: 'Medium',
    status: 'Pending',
    createdAt: daysAgo(2),
    reporterName: 'Priya Nair',
    reporterEmail: 'priya.nair@college.edu',
    upvotes: ['stu-107', 'stu-133', 'stu-152', 'stu-168'],
    updates: [],
  },
  {
    id: 'iss-007',
    title: 'Microscopes not calibrating in Biology Lab',
    description:
      'Most of the microscopes in the Biology Lab are out of calibration. Slides ' +
      'cannot be focused properly, which is affecting the practical sessions for ' +
      'the second-year batches.',
    category: 'Laboratory',
    location: 'Life Sciences Block, Biology Lab',
    severity: 'Medium',
    status: 'Resolved',
    createdAt: daysAgo(14),
    reporterName: 'Sneha Kulkarni',
    reporterEmail: 'sneha.kulkarni@college.edu',
    upvotes: ['stu-121', 'stu-139', 'stu-158'],
    updates: [
      { at: daysAgo(10), note: 'Issue assigned to the lab in-charge.' },
      { at: daysAgo(8), note: 'All microscopes recalibrated by the vendor.' },
    ],
  },
  {
    id: 'iss-008',
    title: 'Broken tube light in corridor near Room 101',
    description:
      'The tube light in the corridor near Room 101 has been flickering and is ' +
      'now completely off. The corridor is very dark in the evenings, especially ' +
      'during the winter months.',
    category: 'Electricity',
    location: 'Academic Block A, Corridor near Room 101',
    severity: 'Low',
    status: 'Resolved',
    createdAt: daysAgo(11),
    reporterName: 'Rohan Mehta',
    reporterEmail: 'rohan.mehta@college.edu',
    upvotes: ['stu-111', 'stu-128'],
    updates: [
      { at: daysAgo(9), note: 'Replacement tube light installed.' },
    ],
  },
];
