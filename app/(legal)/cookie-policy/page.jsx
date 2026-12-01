import Link from 'next/link';

export const metadata = { title: 'Cookie Policy | Baita Prennstoll Hoff' };

export default function CookiePolicy() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>
        Il sito non integra strumenti propri di analisi del traffico, pubblicità o profilazione.
      </p>

      <h2>Mappa e risorse esterne</h2>
      <p>
        La mappa incorporata si carica automaticamente quando ti avvicini alla sezione «Info utili».
        Il browser contatta OpenStreetMap e gli trasmette i dati tecnici della richiesta, come l’indirizzo IP.
        Per informazioni sui cookie e sui dati trattati dal servizio, consulta{' '}
        <a href="https://osmfoundation.org/wiki/Privacy_Policy">l’informativa di OpenStreetMap Foundation</a>.
      </p>
      <p>
        Alcune immagini nella sezione «Cosa fare» sono servite da Unsplash e Il Trentino dei Bambini.
        Quando il browser le carica, invia ai rispettivi server i dati tecnici necessari alla richiesta.
        I link a Vacanze in Baita e ai social portano su siti con informative proprie.
      </p>

      <h2>Impostazioni del browser</h2>
      <p>
        Puoi visualizzare, cancellare o bloccare i cookie nelle impostazioni del browser.
        Per informazioni sugli altri trattamenti e sui tuoi diritti, consulta la{' '}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </>
  );
}
