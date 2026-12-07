const fields = [
  ['name', 'Nome', 120],
  ['email', 'Email', 254],
  ['phone', 'Telefono', 40],
  ['dates', 'Date soggiorno', 160],
  ['guests', 'Ospiti', 1],
  ['message', 'Messaggio', 3000],
];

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
  const [name, email, , , guests] = values;
  if (!name || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
    || !/^[1-5]$/.test(guests)
    || values.some((value, index) => value.length > fields[index][2])) {
    return Response.json({ error: 'Controlla i dati inseriti nel modulo.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: 'Invio momentaneamente non disponibile.' }, { status: 503 });
  }

  const text = fields
    .map(([, label], index) => values[index] && `${label}: ${values[index]}`)
    .filter(Boolean)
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
