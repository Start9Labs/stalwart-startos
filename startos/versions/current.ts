import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.2.2:0',
  releaseNotes: {
    en_US: `Updated Stalwart to 1.2.2.

**After updating**

- In the web console, run a spam filter maintenance task that updates the rules, so the new QR code checks are scored
- If you relay outgoing mail through another server with a username and password, enter those credentials again in the relay route's new authentication setting

**Features**

- Scheduled online backups of the mail store, to a directory or S3-compatible storage
- The spam filter reads QR codes in images and messages
- Email signatures with an inline logo fit, and IMAP clients can ask for compressed connections
- Group mailboxes show up in Outlook, Apple Mail and on ActiveSync devices

**Security**

- Accounts that may not send mail can no longer send it through mail filters or the JMAP API
- App passwords and API keys no longer reach mail, calendars or contacts they lack permission for over Exchange, WebDAV or push
- Failed logins no longer write the presented credential to the log

**Fixes**

- iPhones no longer block sending after holding many idle connections, and Outlook for Mac can add the account
- Outlook in cached mode picks up folders, events and contacts changed from other clients without a restart
- Vacation replies come from the address the mail was sent to
- Web console: calendars, address books and mailboxes that still hold items can be deleted, and dashboard charts no longer stretch short bursts into hours of activity

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.2)`,
    es_ES: `Stalwart actualizado a 1.2.2.

**Después de actualizar**

- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que se puntúen las nuevas comprobaciones de códigos QR
- Si reenvías el correo saliente a través de otro servidor con usuario y contraseña, vuelve a introducir esas credenciales en el nuevo ajuste de autenticación de la ruta de reenvío

**Novedades**

- Copias de seguridad en línea programadas del almacén de correo, en un directorio o en almacenamiento compatible con S3
- El filtro de spam lee códigos QR en imágenes y mensajes
- Caben las firmas de correo con un logotipo incrustado, y los clientes IMAP pueden pedir conexiones comprimidas
- Los buzones de grupo aparecen en Outlook, Apple Mail y en dispositivos ActiveSync

**Seguridad**

- Las cuentas sin permiso para enviar correo ya no pueden enviarlo mediante filtros de correo ni la API JMAP
- Las contraseñas de aplicación y las claves de API ya no acceden a correo, calendarios o contactos para los que no tienen permiso por Exchange, WebDAV o push
- Los inicios de sesión fallidos ya no escriben en el registro la credencial presentada

**Correcciones**

- Los iPhone ya no bloquean el envío tras mantener muchas conexiones inactivas, y Outlook para Mac puede añadir la cuenta
- Outlook en modo caché recoge sin reiniciar las carpetas, eventos y contactos cambiados desde otros clientes
- Las respuestas automáticas de vacaciones salen de la dirección a la que se envió el correo
- Consola web: se pueden eliminar calendarios, libretas de direcciones y buzones que aún contienen elementos, y los gráficos del panel ya no convierten picos breves en horas de actividad

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.2)`,
    de_DE: `Stalwart auf 1.2.2 aktualisiert.

**Nach dem Update**

- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit die neuen QR-Code-Prüfungen bewertet werden
- Wenn du ausgehende Mails über einen anderen Server mit Benutzername und Passwort weiterleitest, gib diese Zugangsdaten in der neuen Authentifizierungseinstellung der Relay-Route erneut ein

**Neuerungen**

- Geplante Online-Backups des Mailspeichers in ein Verzeichnis oder S3-kompatiblen Speicher
- Der Spamfilter liest QR-Codes in Bildern und Nachrichten
- E-Mail-Signaturen mit eingebettetem Logo passen hinein, und IMAP-Clients können komprimierte Verbindungen anfordern
- Gruppenpostfächer erscheinen in Outlook, Apple Mail und auf ActiveSync-Geräten

**Sicherheit**

- Konten ohne Sendeberechtigung können keine Mails mehr über Mailfilter oder die JMAP-API senden
- App-Passwörter und API-Schlüssel erreichen über Exchange, WebDAV oder Push keine Mails, Kalender oder Kontakte mehr, für die ihnen die Berechtigung fehlt
- Fehlgeschlagene Anmeldungen schreiben die verwendeten Zugangsdaten nicht mehr ins Log

**Korrekturen**

- iPhones blockieren das Senden nicht mehr, nachdem sie viele ruhende Verbindungen gehalten haben, und Outlook für Mac kann das Konto hinzufügen
- Outlook im Cache-Modus übernimmt ohne Neustart Ordner, Termine und Kontakte, die in anderen Clients geändert wurden
- Abwesenheitsantworten kommen von der Adresse, an die die Mail gesendet wurde
- Webkonsole: Kalender, Adressbücher und Postfächer mit Inhalt lassen sich löschen, und Dashboard-Diagramme dehnen kurze Spitzen nicht mehr auf Stunden aus

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.2)`,
    pl_PL: `Zaktualizowano Stalwart do 1.2.2.

**Po aktualizacji**

- W konsoli internetowej uruchom zadanie konserwacji filtra spamu aktualizujące reguły, aby nowe kontrole kodów QR były punktowane
- Jeśli przekazujesz pocztę wychodzącą przez inny serwer z nazwą użytkownika i hasłem, wprowadź te dane ponownie w nowym ustawieniu uwierzytelniania trasy przekazywania

**Nowości**

- Planowane kopie zapasowe online magazynu poczty do katalogu lub magazynu zgodnego z S3
- Filtr spamu odczytuje kody QR w obrazach i wiadomościach
- Mieszczą się podpisy e-mail z osadzonym logo, a klienci IMAP mogą prosić o skompresowane połączenia
- Skrzynki grupowe pojawiają się w Outlooku, Apple Mail i na urządzeniach ActiveSync

**Bezpieczeństwo**

- Konta bez uprawnienia do wysyłania poczty nie mogą już jej wysyłać przez filtry poczty ani API JMAP
- Hasła aplikacji i klucze API nie mają już dostępu przez Exchange, WebDAV ani push do poczty, kalendarzy czy kontaktów, do których nie mają uprawnień
- Nieudane logowania nie zapisują już w dzienniku podanych danych uwierzytelniających

**Poprawki**

- iPhone'y nie blokują już wysyłania po utrzymywaniu wielu bezczynnych połączeń, a Outlook dla Maca może dodać konto
- Outlook w trybie buforowanym bez ponownego uruchamiania pobiera foldery, wydarzenia i kontakty zmienione w innych klientach
- Automatyczne odpowiedzi urlopowe przychodzą z adresu, na który wysłano wiadomość
- Konsola internetowa: można usuwać kalendarze, książki adresowe i skrzynki, które wciąż zawierają elementy, a wykresy panelu nie rozciągają już krótkich skoków na godziny aktywności

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.2)`,
    fr_FR: `Stalwart mis à jour vers 1.2.2.

**Après la mise à jour**

- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les nouvelles vérifications des codes QR soient notées
- Si vous relayez le courrier sortant via un autre serveur avec un nom d'utilisateur et un mot de passe, saisissez de nouveau ces identifiants dans le nouveau réglage d'authentification de la route de relais

**Nouveautés**

- Sauvegardes en ligne planifiées du stockage de courrier, vers un répertoire ou un stockage compatible S3
- Le filtre anti-spam lit les codes QR dans les images et les messages
- Les signatures d'e-mail avec un logo intégré tiennent, et les clients IMAP peuvent demander des connexions compressées
- Les boîtes aux lettres de groupe apparaissent dans Outlook, Apple Mail et sur les appareils ActiveSync

**Sécurité**

- Les comptes sans autorisation d'envoi ne peuvent plus envoyer de courrier via les filtres de messagerie ou l'API JMAP
- Les mots de passe d'application et les clés d'API n'accèdent plus, via Exchange, WebDAV ou push, au courrier, aux calendriers ou aux contacts pour lesquels ils n'ont pas d'autorisation
- Les connexions échouées n'écrivent plus l'identifiant présenté dans le journal

**Corrections**

- Les iPhone ne bloquent plus l'envoi après avoir maintenu de nombreuses connexions inactives, et Outlook pour Mac peut ajouter le compte
- Outlook en mode mis en cache récupère sans redémarrage les dossiers, événements et contacts modifiés depuis d'autres clients
- Les réponses d'absence partent de l'adresse à laquelle le courrier a été envoyé
- Console web : les calendriers, carnets d'adresses et boîtes aux lettres contenant encore des éléments peuvent être supprimés, et les graphiques du tableau de bord n'étirent plus de brefs pics sur des heures d'activité

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
