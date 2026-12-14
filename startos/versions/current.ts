import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { updateRolePermissions } from '../maintenance'

export const current = VersionInfo.of({
  version: '1.3.0:0',
  // Keep the pre-1.2.2 steps while an update can skip 1.2.2's release notes.
  releaseNotes: {
    en_US: `Updated Stalwart to 1.3.0 and its web console to 2.3.0.

**After updating**

- Reply links in calendar invitations sent before this update no longer work
- If an OpenID Connect directory was marked as a trusted provider, add its issuer's host name or address to the Tenant Trusted Destinations system setting

**After updating from a version older than 1.2.2**

- If your outgoing relay used a username and password and the route no longer has authentication configured, re-enter the credentials in the route's Authentication setting
- In the web console, run a spam filter maintenance task that updates the rules, so the QR code checks are scored

**Features**

- Booking pages: public scheduling pages for one-on-one, group, round-robin and resource bookings
- Meeting polls with public voting pages that turn into a calendar event
- Video meeting rooms for bookings and polls through Zoom, BigBlueButton, Jitsi and other providers
- Existing user, group and administrator roles receive the permissions the new features need
- A language picker on the sign-in page

**Security**

- A web page can no longer get its visitors banned through failed sign-in attempts
- The web console can no longer be embedded in another site (clickjacking)
- Shared mailbox, calendar and push notification access checks are tightened

**Fixes**

- Calendar descriptions, recurring event cancellations and Outlook, Apple Mail, Evolution and Nine calendar sync
- DNSSEC validation no longer fails for mixed-case mail server names
- IMAP clients no longer pick another account's Sent or Trash folder

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.0)`,
    es_ES: `Stalwart actualizado a 1.3.0 y su consola web a 2.3.0.

**Después de actualizar**

- Los enlaces de respuesta de las invitaciones de calendario enviadas antes de esta actualización dejan de funcionar
- Si un directorio OpenID Connect estaba marcado como proveedor de confianza, añade el nombre de host o la dirección de su emisor al ajuste del sistema Tenant Trusted Destinations

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si tu servidor de reenvío usaba un usuario y una contraseña y la ruta ya no tiene autenticación configurada, vuelve a introducir las credenciales en el ajuste de autenticación de la ruta
- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que se puntúen las comprobaciones de códigos QR

**Novedades**

- Páginas de reserva: páginas públicas de programación de citas individuales, grupales, rotativas y de recursos
- Encuestas de reunión con páginas públicas de votación que se convierten en un evento de calendario
- Salas de videollamada para reservas y encuestas mediante Zoom, BigBlueButton, Jitsi y otros proveedores
- Los roles existentes de usuario, grupo y administrador reciben los permisos que necesitan las nuevas funciones
- Un selector de idioma en la página de inicio de sesión

**Seguridad**

- Una página web ya no puede hacer que se bloquee a sus visitantes mediante intentos fallidos de inicio de sesión
- La consola web ya no puede incrustarse en otro sitio (clickjacking)
- Se refuerzan las comprobaciones de acceso a buzones y calendarios compartidos y a las notificaciones push

**Correcciones**

- Descripciones de calendario, cancelaciones de eventos recurrentes y sincronización de calendarios en Outlook, Apple Mail, Evolution y Nine
- La validación DNSSEC ya no falla con nombres de servidores de correo en mayúsculas y minúsculas
- Los clientes IMAP ya no eligen la carpeta Enviados o Papelera de otra cuenta

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.0)`,
    de_DE: `Stalwart auf 1.3.0 und seine Webkonsole auf 2.3.0 aktualisiert.

**Nach dem Update**

- Antwortlinks in Kalendereinladungen, die vor diesem Update verschickt wurden, funktionieren nicht mehr
- Wenn ein OpenID-Connect-Verzeichnis als vertrauenswürdiger Anbieter markiert war, trage den Hostnamen oder die Adresse seines Ausstellers in die Systemeinstellung Tenant Trusted Destinations ein

**Nach einem Update von einer Version vor 1.2.2**

- Wenn dein ausgehendes Relay einen Benutzernamen und ein Passwort verwendete und in der Route keine Authentifizierung mehr eingestellt ist, gib die Zugangsdaten dort erneut ein
- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit die QR-Code-Prüfungen bewertet werden

**Funktionen**

- Buchungsseiten: öffentliche Terminseiten für Einzel-, Gruppen-, Rotations- und Ressourcenbuchungen
- Terminumfragen mit öffentlichen Abstimmungsseiten, die zu einem Kalendertermin werden
- Videokonferenzräume für Buchungen und Umfragen über Zoom, BigBlueButton, Jitsi und weitere Anbieter
- Bestehende Benutzer-, Gruppen- und Administratorrollen erhalten die Berechtigungen, die die neuen Funktionen brauchen
- Eine Sprachauswahl auf der Anmeldeseite

**Sicherheit**

- Eine Webseite kann ihre Besucher nicht mehr durch fehlgeschlagene Anmeldeversuche sperren lassen
- Die Webkonsole kann nicht mehr in eine andere Website eingebettet werden (Clickjacking)
- Strengere Zugriffsprüfungen für geteilte Postfächer, Kalender und Push-Benachrichtigungen

**Korrekturen**

- Kalenderbeschreibungen, Absagen wiederkehrender Termine und Kalendersynchronisierung in Outlook, Apple Mail, Evolution und Nine
- Die DNSSEC-Validierung schlägt bei Mailservernamen mit Groß- und Kleinbuchstaben nicht mehr fehl
- IMAP-Clients wählen nicht mehr den Gesendet- oder Papierkorb-Ordner eines anderen Kontos

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.0)`,
    pl_PL: `Zaktualizowano Stalwart do 1.3.0, a jego konsolę internetową do 2.3.0.

**Po aktualizacji**

- Linki odpowiedzi w zaproszeniach kalendarza wysłanych przed tą aktualizacją przestają działać
- Jeśli katalog OpenID Connect był oznaczony jako zaufany dostawca, dodaj nazwę hosta lub adres jego wystawcy do ustawienia systemowego Tenant Trusted Destinations

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekaźnik poczty wychodzącej używał nazwy użytkownika i hasła, a trasa nie ma już skonfigurowanego uwierzytelniania, wprowadź te dane ponownie w ustawieniach uwierzytelniania trasy
- W konsoli internetowej uruchom zadanie konserwacji filtra spamu aktualizujące reguły, aby kontrole kodów QR były punktowane

**Nowości**

- Strony rezerwacji: publiczne strony umawiania spotkań indywidualnych, grupowych, rotacyjnych i rezerwacji zasobów
- Ankiety spotkań z publicznymi stronami głosowania, które zamieniają się w wydarzenie w kalendarzu
- Pokoje wideokonferencji dla rezerwacji i ankiet przez Zoom, BigBlueButton, Jitsi i innych dostawców
- Istniejące role użytkownika, grupy i administratora otrzymują uprawnienia potrzebne nowym funkcjom
- Wybór języka na stronie logowania

**Bezpieczeństwo**

- Strona internetowa nie może już doprowadzić do zablokowania swoich odwiedzających przez nieudane próby logowania
- Konsoli internetowej nie można już osadzić w innej witrynie (clickjacking)
- Zaostrzone kontrole dostępu do udostępnionych skrzynek, kalendarzy i powiadomień push

**Poprawki**

- Opisy w kalendarzu, odwołania wydarzeń cyklicznych oraz synchronizacja kalendarzy w Outlooku, Apple Mail, Evolution i Nine
- Walidacja DNSSEC nie kończy się już błędem dla nazw serwerów pocztowych pisanych wielkimi i małymi literami
- Klienci IMAP nie wybierają już folderu Wysłane ani Kosz innego konta

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.0)`,
    fr_FR: `Stalwart mis à jour vers 1.3.0 et sa console web vers 2.3.0.

**Après la mise à jour**

- Les liens de réponse des invitations de calendrier envoyées avant cette mise à jour ne fonctionnent plus
- Si un annuaire OpenID Connect était marqué comme fournisseur de confiance, ajoutez le nom d'hôte ou l'adresse de son émetteur au réglage système Tenant Trusted Destinations

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si le relais sortant utilisait un nom d'utilisateur et un mot de passe et que sa route n'a plus d'authentification configurée, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route
- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les vérifications des codes QR soient notées

**Fonctionnalités**

- Pages de réservation : pages publiques de prise de rendez-vous individuels, de groupe, en rotation et de ressources
- Sondages de réunion avec des pages de vote publiques qui deviennent un événement de calendrier
- Salles de visioconférence pour les réservations et les sondages via Zoom, BigBlueButton, Jitsi et d'autres fournisseurs
- Les rôles existants d'utilisateur, de groupe et d'administrateur reçoivent les permissions dont les nouvelles fonctions ont besoin
- Un sélecteur de langue sur la page de connexion

**Sécurité**

- Une page web ne peut plus faire bannir ses visiteurs par des échecs de connexion
- La console web ne peut plus être intégrée dans un autre site (clickjacking)
- Contrôles d'accès renforcés pour les boîtes aux lettres et calendriers partagés et les notifications push

**Corrections**

- Descriptions de calendrier, annulations d'événements récurrents et synchronisation des calendriers dans Outlook, Apple Mail, Evolution et Nine
- La validation DNSSEC n'échoue plus pour les noms de serveurs de messagerie en majuscules et minuscules
- Les clients IMAP ne choisissent plus le dossier Envoyés ou Corbeille d'un autre compte

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.0)`,
  },
  migrations: {
    up: async ({ effects }) => updateRolePermissions(effects),
    down: IMPOSSIBLE,
  },
})
