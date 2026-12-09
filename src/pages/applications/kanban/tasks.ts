export const columns = ["To Do task", "In Progress", "Completed"] as const;
export type Column = (typeof columns)[number];
export const members = [
  { name: "Arda Cruz", photo: 8 },
  { name: "Alice Turner", photo: 9 },
  { name: "Max Novak", photo: 11 },
  { name: "Anita Cruz", photo: 10 },
];

export type Task = {
  id: string;
  title: string;
  team: string;
  column: Column;
  days: number;
  attachments: number;
  comments: number;
  members: number[];
  date: string;
};

const firstPage: [string, string, number, number, number, Column][] = [
  ["Webdev", "Cisco Team", 12, 7, 8, columns[0]],
  ["Create a new theme", "Gento Team", 9, 3, 5, columns[0]],
  ["Improve social banners", "Developing Team", 17, 5, 9, columns[0]],
  ["Health app", "Design Team", 21, 2, 7, columns[0]],
  ["Cloud computing", "Gento Team", 31, 2, 0, columns[1]],
  ["Update subscription", "Developing Team", 15, 5, 4, columns[1]],
  ["Poster design", "Design Team", 5, 10, 4, columns[1]],
  ["Landing page", "Design Team", 11, 7, 8, columns[2]],
  ["Food app design", "Design Team", 21, 4, 5, columns[2]],
  ["Web design", "Cisco Team", 14, 12, 8, columns[2]],
  ["Flyer design", "Developing Team", 22, 5, 13, columns[2]],
  ["Cloud computing", "Gento Team", 12, 6, 7, columns[2]],
];

const otherTasks = [
  "Design new dashboard",
  "Review user feedback",
  "Build the component library",
  "Update the calendar layout",
  "Design the product list",
  "Collect references",
  "Map application routes",
  "Review checkout flow",
  "Update mobile navigation",
  "Audit form labels",
  "Prepare release notes",
  "Test sign-in flow",
  "Review onboarding",
  "Update project brief",
  "Publish design assets",
];

export const initialTasks: Task[] = firstPage.map(
  ([title, team, days, attachments, comments, column], index) => ({
    id: String(index),
    title,
    team,
    days,
    attachments,
    comments,
    column,
    date: "2021-04-12",
    members: [index % 4, (index + 1) % 4, (index + 2) % 4],
  }),
);

otherTasks.forEach((title, index) => {
  initialTasks.push({
    id: "backlog-" + index,
    title,
    team: firstPage[index % firstPage.length][1],
    column: columns[index % 3],
    days: index + 3,
    attachments: 0,
    comments: 0,
    date: index < 12 ? "2021-04-13" : "2021-04-14",
    members: [index % 4],
  });
});
