export const descriptions: Record<string, string> = {
  '/': 'Familiäre Kita in Panketal-Zepernick am S-Bahnhof Röntgental. Kinder von 1 bis 6 Jahren spielen und lernen in drei altersgemischten Gruppen.',
  '/paedagogischer-ansatz': 'Wie Kinder in der Kita Knirpsenstadt in Panketal im Alltag lernen und was der Situationsansatz für unsere Arbeit bedeutet.',
  '/team': 'Lernen Sie das Team der Kita Knirpsenstadt kennen und erfahren Sie, wie wir die Kinder bis zum Schuleintritt begleiten.',
  '/vereinsleben': 'Wie Eltern die Kita Knirpsenstadt in Panketal mitgestalten und welche Aufgaben der Elternverein übernimmt.',
  '/dokumente': 'Satzung, Elternbeitragsordnung und weitere Dokumente der Kita Knirpsenstadt in Panketal zum Herunterladen.',
  '/sponsoren': 'Diese Sponsoren und Spender unterstützen den Elternverein Knirpsenstadt e.V. und unsere Kita in Panketal.',
  '/stellen': 'Informationen zu offenen Stellen und Initiativbewerbungen bei der Kita Knirpsenstadt in Panketal-Zepernick.',
  '/kalender': 'Termine und Veranstaltungen der Kita Knirpsenstadt in Panketal im Überblick.',
  '/beitragsrechner': 'Berechnen Sie den voraussichtlichen monatlichen Elternbeitrag für einen Platz in der Kita Knirpsenstadt in Panketal.',
  '/impressum': 'Adresse, Telefon und Kontakt zum Elternverein Knirpsenstadt e.V. in der Ahornallee 27 in Panketal sowie das Impressum.',
  '/datenschutz': 'Informationen zum Datenschutz und zur Verarbeitung personenbezogener Daten auf der Website der Kita Knirpsenstadt.',
  '/sitemap': 'Alle Seiten der Kita Knirpsenstadt im Überblick, vom pädagogischen Ansatz bis zum Beitragsrechner.',
};

export function canonicalPath(path: string) {
  return path === '/' ? '/' : path.replace(/\/+$/, '') + '/';
}
