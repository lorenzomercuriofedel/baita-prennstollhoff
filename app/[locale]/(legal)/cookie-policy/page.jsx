import { getTranslator, localeAlternates, localePath } from '@/lib/i18n';
import Link from 'next/link';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getTranslator(locale);
  return {
    title: `${t('Cookie Policy')} | Baita Prennstoll Hoff`,
    alternates: localeAlternates(locale, '/cookie-policy'),
  };
}

export default async function CookiePolicy({ params }) {
  const { locale } = await params;
  const t = getTranslator(locale);
  return (
    <>
      <h1>{t("Cookie Policy")}</h1>
      <p>
        {t("Il sito non integra strumenti propri di analisi del traffico, pubblicità o profilazione.")}
      </p>

      <h2>{t("Mappa e risorse esterne")}</h2>
      <p>
        {t("La mappa incorporata si carica automaticamente quando ti avvicini alla sezione «Info utili». Il browser contatta OpenStreetMap e gli trasmette i dati tecnici della richiesta, come l’indirizzo IP. Per informazioni sui cookie e sui dati trattati dal servizio, consulta")}{' '}
        <a href="https://osmfoundation.org/wiki/Privacy_Policy">{t("l’informativa di OpenStreetMap Foundation")}</a>.
      </p>
      <p>
        {t("Alcune immagini nella sezione «Cosa fare» sono servite da Unsplash e Il Trentino dei Bambini. Quando il browser le carica, invia ai rispettivi server i dati tecnici necessari alla richiesta. I link a Vacanze in Baita e ai social portano su siti con informative proprie.")}
      </p>

      <h2>{t("Impostazioni del browser")}</h2>
      <p>
        {t("Puoi visualizzare, cancellare o bloccare i cookie nelle impostazioni del browser. Per informazioni sugli altri trattamenti e sui tuoi diritti, consulta la")}{' '}
        <Link href={localePath(locale, "/privacy-policy")}>{t("Privacy Policy")}</Link>.
      </p>
    </>
  );
}
