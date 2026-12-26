const date = new Date(`${wedding.date}T12:00:00Z`);
const displayDate = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'full',
  timeZone: 'UTC',
}).format(date);

const invitationText = {
  date: displayDate,
  time: wedding.time,
  venue: wedding.venue,
  address: wedding.address,
};

for (const [key, value] of Object.entries(invitationText)) {
  for (const element of document.querySelectorAll(`[data-${key}]`)) {
    element.textContent = value;
    element.hidden = !value;
    if (key === 'date') element.dateTime = wedding.date;
  }
}


