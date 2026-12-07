const fields = [
  ['name', 'Nome e cognome', 120],
  ['email', 'Email', 254],
  ['phone', 'Telefono', 40],
  ['arrival', 'Arrivo desiderato', 10],
  ['departure', 'Partenza desiderata', 10],
  ['guests', 'Ospiti', 1],
  ['message', 'Messaggio', 3000],
];

const italianDate = new Intl.DateTimeFormat('it-IT', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

function isValidDate(value) {
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ error: 'Formato della richiesta non valido.' }, { status: 415 });
  }

  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return Response.json({ error: 'Richiesta non valida.' }, { status: 400 });
  }

  if (data.website) return Response.json({ ok: true });

  const values = fields.map(([key]) => typeof data[key] === 'string' ? data[key].trim() : '');
  const [name, email, , arrival, departure, guests] = values;
  if (!name || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
    || !/^[1-5]$/.test(guests)
    || values.some((value, index) => value.length > fields[index][2])) {
    return Response.json({ error: 'Controlla i dati inseriti nel modulo.' }, { status: 400 });
  }

  if ((arrival || departure) && (!isValidDate(arrival) || !isValidDate(departure) || departure <= arrival)) {
    return Response.json({
      error: 'Inserisci entrambe le date. La partenza deve essere successiva all’arrivo.',
    }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: 'Invio momentaneamente non disponibile.' }, { status: 503 });
  }

  const text = fields
    .map(([key, label], index) => {
      const value = values[index];
      return [label, value && (key === 'arrival' || key === 'departure')
        ? italianDate.format(new Date(value))
        : value];
    })
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: ['baitaprennstollhoff@gmail.com'],
        reply_to: email,
        subject: 'Richiesta informazioni – Baita Prennstoll Hoff',
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok) return Response.json({ ok: true });
    console.error('Resend contact request failed', response.status);
  } catch {
    console.error('Resend contact request could not be completed');
  }

  return Response.json({ error: 'Invio non riuscito. Riprova tra poco.' }, { status: 502 });
}
