import { getTranslator, localeAlternates, localePath } from '@/lib/i18n';
import Link from 'next/link';
import { PROPERTY } from '@/lib/data';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getTranslator(locale);
  return {
    title: `${t('Privacy Policy')} | Baita Prennstoll Hoff`,
    alternates: localeAlternates(locale, '/privacy-policy'),
  };
}

export default async function PrivacyPolicy({ params }) {
  const { locale } = await params;
  const t = getTranslator(locale);
  return (
    <>
      <h1>{t("Privacy Policy")}</h1>
      <p>{t("Informativa sul trattamento dei dati personali ai sensi dell’articolo 13 del Regolamento (UE) 2016/679.")}</p>

      <h2>{t("Titolare e contatti")}</h2>
      <p>
        {PROPERTY.owner}{t(", referente di")}{' '}{PROPERTY.name}, {PROPERTY.address}{t(". Per informazioni sul trattamento o per esercitare i tuoi diritti puoi scrivere a")}{' '}
        <a href="mailto:baitaprennstollhoff@gmail.com">baitaprennstollhoff@gmail.com</a>.
      </p>

      <h2>{t("Dati di navigazione e richieste")}</h2>
      <p>
        {t("I sistemi che erogano il sito possono trattare l’indirizzo IP, i dati del browser e le informazioni sulle richieste HTTP per fornire il servizio, garantire la sicurezza e diagnosticare problemi tecnici. La base giuridica è il legittimo interesse al funzionamento e alla sicurezza del sito.")}
      </p>
      <p>
        {t("Se ci contatti, utilizziamo i recapiti e le informazioni che ci comunichi per rispondere. Per le richieste legate a un soggiorno, la base giuridica è l’esecuzione di misure precontrattuali richieste dall’interessato. Per le altre comunicazioni è il legittimo interesse a rispondere. Puoi scegliere se contattarci. Senza i recapiti e i dettagli necessari potremmo non riuscire a rispondere.")}
      </p>

      <h2>{t("Destinatari e conservazione")}</h2>
      <p>
        {t("I dati possono essere trattati dai fornitori di hosting, assistenza tecnica e posta elettronica per i servizi che svolgono e comunicati alle autorità quando previsto dalla legge. I dati tecnici sono conservati per il tempo necessario al funzionamento e alla sicurezza del sito. Le comunicazioni sono conservate per il tempo necessario a gestire la richiesta, fatti salvi gli obblighi di legge e le esigenze di tutela in caso di contestazioni.")}
      </p>

      <h2>{t("Servizi esterni")}</h2>
      <p>
        {t("La mappa di OpenStreetMap e alcune immagini sono caricate da server esterni, che ricevono i dati tecnici necessari a rispondere alla richiesta del browser. La")}{' '}<Link href={localePath(locale, "/cookie-policy")}>{t("Cookie Policy")}</Link>{' '}
        {t("descrive queste risorse. Se usi il modulo sul portale Vacanze in Baita, consulta")}{' '}
        <a href="https://vacanzeinbaita.com/gdpr-termini-e-condizioni">{t("l’informativa del portale")}</a>.
      </p>

      <h2>{t("I tuoi diritti")}</h2>
      <p>
        {t("Nei casi previsti dal GDPR puoi chiedere accesso, rettifica, cancellazione, limitazione e portabilità dei dati, oppure opporti al trattamento. Puoi inoltre presentare un reclamo al")}{' '}
        <a href="https://www.garanteprivacy.it/">{t("Garante per la protezione dei dati personali")}</a>.
      </p>
    </>
  );
}
