const UFC_LEAGUE_ID = '4453';
const API_URL = `https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id=${UFC_LEAGUE_ID}`;

function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'UTC'
  }).format(date);
}

export async function getUpcomingUfcCards(limit = 3) {
  const response = await fetch(API_URL, {
    headers: {
      'User-Agent': 'Discord-UFC-Bot/1.0'
    }
  });

  if (!response.ok) {
    throw new Error(`No se pudo consultar UFC: ${response.status} ${response.statusText}`);
  }

  const payload = await response.json();
  const events = payload.events ?? [];

  return events
    .slice(0, limit)
    .map((event) => ({
      id: event.idEvent,
      title: event.strEvent,
      venue: event.strVenue || 'Sede por confirmar',
      city: event.strCity || 'Ciudad por confirmar',
      country: event.strCountry || 'País por confirmar',
      dateLabel: formatDate(event.dateEvent + 'T' + (event.strTime || '00:00:00')),
      thumb: event.strThumb || null,
      detailsUrl: event.strVideo || event.strTicketUrl || 'https://www.ufc.com/events'
    }));
}
