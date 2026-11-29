// A post goes live at 6 a.m. Eastern (11:00 UTC) on its date.
// The site rebuilds every 2 hours, so scheduled posts appear on their own.
export const isPublished = (data: { draft?: boolean; date: Date }) =>
  !data.draft && data.date.getTime() + 11 * 3600 * 1000 <= Date.now();
