export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  startISO: string;
  endISO: string;
  url?: string;
}

/**
 * Converts an ISO-8601 timestamp (e.g. 2027-01-23T09:00:00+05:30)
 * to UTC basic format YYYYMMDDTHHMMSSZ required by Google Calendar and iCalendar.
 */
function toUtcCalendarStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '20270123T033000Z';
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const dates = `${toUtcCalendarStamp(event.startISO)}/${toUtcCalendarStamp(event.endISO)}`;
  const details = event.url ? `${event.description}\n\nRegister: ${event.url}` : event.description;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates,
    details,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsDataUri(event: CalendarEventInput): string {
  const dtStart = toUtcCalendarStamp(event.startISO);
  const dtEnd = toUtcCalendarStamp(event.endISO);
  const dtStamp = toUtcCalendarStamp(new Date().toISOString());
  const details = event.url ? `${event.description}\\n\\nRegister: ${event.url}` : event.description;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//QShala//QQQ 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:qqq-2027-${dtStart}@qqq.qshala.com`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(details)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    ...(event.url ? [`URL:${event.url}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
}
