export function moscowHour(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Moscow',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const hour = parts.find(part => part.type === 'hour')?.value ?? '00';

  return hour.padStart(2, '0');
}
