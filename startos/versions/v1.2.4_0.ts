import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { updateRolePermissions } from '../maintenance'

export const v_1_2_4_0 = VersionInfo.of({
  version: '1.2.4:0',
  // Keep the pre-1.2.2 steps while an update can skip 1.2.2's release notes.
  releaseNotes: {
    en_US: `Updated Stalwart to 1.2.4 and its web console to 2.2.0.

**After updating from a version older than 1.2.2**

- If your outgoing relay used a username and password and the route no longer has authentication configured, re-enter the credentials in the route's Authentication setting
- In the web console, run a spam filter maintenance task that updates the rules, so the QR code checks are scored

**Features**

- Server, tenant and domain branding for the sign-in pages and for calendar invitation and alarm emails
- Metric alerts can notify by email, SMS, WhatsApp, Telegram, Matrix, Slack, webhook, ntfy, Gotify or PagerDuty
- Apple Notes on macOS can create and edit notes

**Security**

- Crafted DMARC, TLS and abuse reports can no longer exhaust the server's memory or stall incoming mail
- Calendar events with oversized repeat rules can no longer exhaust memory or flood the mail queue

**Fixes**

- Calendar invitation and alarm emails and the RSVP page use the built-in templates with your branding; custom templates are no longer used
- iOS Mail downloads attachments reliably and uses the Junk folder as its spam folder
- Outlook for Mac can mark mail read, move it and delete it
- Users without the Impersonate permission can restore their archived items again

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.4)`,
    es_ES: `Stalwart actualizado a 1.2.4 y su consola web a 2.2.0.

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si tu servidor de reenvío usaba un usuario y una contraseña y la ruta ya no tiene autenticación configurada, vuelve a introducir las credenciales en el ajuste de autenticación de la ruta
- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que se puntúen las comprobaciones de códigos QR

**Novedades**

- Personalización de marca por servidor, inquilino y dominio para las páginas de inicio de sesión y los correos de invitaciones y alarmas de calendario
- Las alertas de métricas pueden avisar por correo, SMS, WhatsApp, Telegram, Matrix, Slack, webhook, ntfy, Gotify o PagerDuty
- Apple Notas en macOS puede crear y editar notas

**Seguridad**

- Los informes DMARC, TLS y de abuso manipulados ya no pueden agotar la memoria del servidor ni bloquear el correo entrante
- Los eventos de calendario con reglas de repetición excesivas ya no pueden agotar la memoria ni saturar la cola de correo

**Correcciones**

- Los correos de invitaciones y alarmas de calendario y la página de respuesta usan las plantillas integradas con tu marca; las plantillas personalizadas ya no se usan
- Mail de iOS descarga los adjuntos de forma fiable y usa la carpeta Junk como carpeta de spam
- Outlook para Mac puede marcar correo como leído, moverlo y eliminarlo
- Los usuarios sin el permiso Impersonate vuelven a poder restaurar sus elementos archivados

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.4)`,
    de_DE: `Stalwart auf 1.2.4 und seine Webkonsole auf 2.2.0 aktualisiert.

**Nach einem Update von einer Version vor 1.2.2**

- Wenn dein ausgehendes Relay einen Benutzernamen und ein Passwort verwendete und in der Route keine Authentifizierung mehr eingestellt ist, gib die Zugangsdaten dort erneut ein
- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit die QR-Code-Prüfungen bewertet werden

**Neuerungen**

- Branding für Server, Mandanten und Domains auf den Anmeldeseiten und in E-Mails zu Kalendereinladungen und -erinnerungen
- Metrik-Warnungen können per E-Mail, SMS, WhatsApp, Telegram, Matrix, Slack, Webhook, ntfy, Gotify oder PagerDuty benachrichtigen
- Apple Notizen unter macOS kann Notizen erstellen und bearbeiten

**Sicherheit**

- Manipulierte DMARC-, TLS- und Missbrauchsberichte können den Speicher des Servers nicht mehr erschöpfen oder eingehende Mails blockieren
- Kalendertermine mit übergroßen Wiederholungsregeln können den Speicher nicht mehr erschöpfen oder die Mail-Warteschlange fluten

**Korrekturen**

- E-Mails zu Kalendereinladungen und -erinnerungen sowie die Antwortseite verwenden die eingebauten Vorlagen mit deinem Branding; eigene Vorlagen werden nicht mehr verwendet
- iOS Mail lädt Anhänge zuverlässig herunter und verwendet den Junk-Ordner als Spam-Ordner
- Outlook für Mac kann Mails als gelesen markieren, verschieben und löschen
- Benutzer ohne die Berechtigung Impersonate können ihre archivierten Elemente wieder wiederherstellen

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.4)`,
    pl_PL: `Zaktualizowano Stalwart do 1.2.4, a jego konsolę internetową do 2.2.0.

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekaźnik poczty wychodzącej używał nazwy użytkownika i hasła, a trasa nie ma już skonfigurowanego uwierzytelniania, wprowadź te dane ponownie w ustawieniach uwierzytelniania trasy
- W konsoli internetowej uruchom zadanie konserwacji filtra spamu aktualizujące reguły, aby kontrole kodów QR były punktowane

**Nowości**

- Własny branding serwera, najemców i domen na stronach logowania oraz w wiadomościach z zaproszeniami i przypomnieniami kalendarza
- Alerty metryk mogą powiadamiać przez e-mail, SMS, WhatsApp, Telegram, Matrix, Slack, webhook, ntfy, Gotify lub PagerDuty
- Notatki Apple w macOS mogą tworzyć i edytować notatki

**Bezpieczeństwo**

- Spreparowane raporty DMARC, TLS i o nadużyciach nie mogą już wyczerpać pamięci serwera ani wstrzymać poczty przychodzącej
- Wydarzenia kalendarza z nadmiernymi regułami powtarzania nie mogą już wyczerpać pamięci ani zalać kolejki poczty

**Poprawki**

- Wiadomości z zaproszeniami i przypomnieniami kalendarza oraz strona odpowiedzi używają wbudowanych szablonów z Twoim brandingiem; własne szablony nie są już używane
- Poczta w iOS niezawodnie pobiera załączniki i używa folderu Junk jako folderu spamu
- Outlook dla Maca może oznaczać pocztę jako przeczytaną, przenosić ją i usuwać
- Użytkownicy bez uprawnienia Impersonate znów mogą przywracać zarchiwizowane elementy

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.4)`,
    fr_FR: `Stalwart mis à jour vers 1.2.4 et sa console web vers 2.2.0.

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si le relais sortant utilisait un nom d'utilisateur et un mot de passe et que sa route n'a plus d'authentification configurée, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route
- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les vérifications des codes QR soient notées

**Nouveautés**

- Personnalisation de la marque par serveur, locataire et domaine pour les pages de connexion et les e-mails d'invitation et d'alarme de calendrier
- Les alertes de métriques peuvent notifier par e-mail, SMS, WhatsApp, Telegram, Matrix, Slack, webhook, ntfy, Gotify ou PagerDuty
- Apple Notes sur macOS peut créer et modifier des notes

**Sécurité**

- Les rapports DMARC, TLS et d'abus piégés ne peuvent plus épuiser la mémoire du serveur ni bloquer le courrier entrant
- Les événements de calendrier aux règles de répétition démesurées ne peuvent plus épuiser la mémoire ni saturer la file d'envoi

**Corrections**

- Les e-mails d'invitation et d'alarme de calendrier et la page de réponse utilisent les modèles intégrés avec votre marque ; les modèles personnalisés ne sont plus utilisés
- Mail sur iOS télécharge les pièces jointes de façon fiable et utilise le dossier Junk comme dossier de spam
- Outlook pour Mac peut marquer le courrier comme lu, le déplacer et le supprimer
- Les utilisateurs sans l'autorisation Impersonate peuvent de nouveau restaurer leurs éléments archivés

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.4)`,
  },
  migrations: {
    up: async ({ effects }) => updateRolePermissions(effects),
    down: IMPOSSIBLE,
  },
})
