import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.3.1:0',
  // Keep the pre-1.3.0 and pre-1.2.2 steps while an update can skip those versions' release notes.
  releaseNotes: {
    en_US: `Updated Stalwart to 1.3.1 and its web console to 2.3.1.

**Before updating**

- Rewrite any regular expressions in user Sieve filters that use lookarounds, backreferences or atomic groups. These patterns can stop matching after the update

**After updating from a version older than 1.3.0**

- If you used a custom RSVP URL, set the **Public URL** in [Public Pages](https://stalw.art/docs/collaboration/public-pages/) to its base HTTPS address without the RSVP path. This is also the default base address for booking and poll links
- If an OpenID Connect directory was marked as a trusted provider, add its issuer's host name or address to the Tenant Trusted Destinations system setting

**After updating from a version older than 1.2.2**

- If your outgoing relay used a username and password and the route no longer has authentication configured, re-enter the credentials in the route's Authentication setting
- In the web console, run a spam filter maintenance task that updates the rules, so the QR code checks are scored

**Security**

- Tenant administrators can no longer see the accounts, free/busy or working hours of other tenants
- Moving an account to another tenant removes its shares with accounts outside the new tenant. Shares left over from earlier moves must be removed by their owner
- Outgoing mail to domains with an enforced MTA-STS policy always verifies the receiving server's certificate
- HTTP trace logs redact authorization credentials and cookies from request headers
- Hardened Sieve filters and message parsing against oversized or slow inputs

**Fixes**

- Reply links in calendar invitations sent before 1.3.0 work again until they expire (90 days by default)
- Replies from Apple Calendar update the organizer's event
- Turning off a domain now stops it from receiving mail and its accounts from signing in
- Cached-mode Outlook no longer misses new calendar events and tasks
- Contact birthdays and dates keep their day
- Calendars allow up to 100 attendees per event by default, up from 20
- In the web console, Save no longer drops a value that is still being typed

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.1)`,
    es_ES: `Stalwart actualizado a 1.3.1 y su consola web a 2.3.1.

**Antes de actualizar**

- Reescribe las expresiones regulares de los filtros Sieve de usuario que usen aserciones de búsqueda hacia delante o hacia atrás, referencias hacia atrás o grupos atómicos. Esos patrones pueden dejar de coincidir tras la actualización

**Después de actualizar desde una versión anterior a la 1.3.0**

- Si usabas una URL de respuesta personalizada, configura la **URL pública** en [Páginas públicas](https://stalw.art/docs/collaboration/public-pages/) con su dirección HTTPS base sin la ruta de respuesta. Esta también será la dirección base predeterminada de los enlaces de reserva y encuesta
- Si un directorio OpenID Connect estaba marcado como proveedor de confianza, añade el nombre de host o la dirección de su emisor al ajuste del sistema Tenant Trusted Destinations

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si tu servidor de reenvío usaba un usuario y una contraseña y la ruta ya no tiene autenticación configurada, vuelve a introducir las credenciales en el ajuste de autenticación de la ruta
- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que se puntúen las comprobaciones de códigos QR

**Seguridad**

- Los administradores de un inquilino ya no pueden ver las cuentas, la disponibilidad ni el horario laboral de otros inquilinos
- Mover una cuenta a otro inquilino elimina sus elementos compartidos con cuentas ajenas al nuevo inquilino. Los que queden de traslados anteriores debe eliminarlos su propietario
- El correo saliente hacia dominios con una política MTA-STS obligatoria siempre verifica el certificado del servidor receptor
- Los registros de traza HTTP ocultan las credenciales de autorización y las cookies de las cabeceras de las solicitudes
- Filtros Sieve y análisis de mensajes reforzados frente a entradas enormes o lentas

**Correcciones**

- Los enlaces de respuesta de las invitaciones de calendario enviadas antes de la 1.3.0 vuelven a funcionar hasta que caducan (90 días por defecto)
- Las respuestas de Apple Calendar actualizan el evento del organizador
- Desactivar un dominio ahora impide que reciba correo y que sus cuentas inicien sesión
- Outlook en modo caché ya no pierde nuevos eventos y tareas del calendario
- Los cumpleaños y fechas de los contactos conservan el día
- Los calendarios admiten por defecto hasta 100 asistentes por evento, en lugar de 20
- En la consola web, Guardar ya no descarta un valor que aún se está escribiendo

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.1)`,
    de_DE: `Stalwart auf 1.3.1 und seine Webkonsole auf 2.3.1 aktualisiert.

**Vor dem Update**

- Passe reguläre Ausdrücke in Sieve-Filtern von Benutzern an, wenn sie Lookarounds, Rückreferenzen oder atomare Gruppen verwenden. Solche Muster können nach dem Update keine Treffer mehr liefern

**Nach dem Update von einer Version vor 1.3.0**

- Falls du eine eigene Antwort-URL genutzt hast, setze die **Öffentliche URL** unter [Öffentliche Seiten](https://stalw.art/docs/collaboration/public-pages/) auf deren HTTPS-Basisadresse ohne den Antwortpfad. Sie dient auch als Standard-Basisadresse für Buchungs- und Umfragelinks
- Falls ein OpenID-Connect-Verzeichnis als vertrauenswürdiger Anbieter markiert war, füge den Hostnamen oder die Adresse seines Ausstellers zur Systemeinstellung Tenant Trusted Destinations hinzu

**Nach dem Update von einer Version vor 1.2.2**

- Falls dein ausgehendes Relay Benutzername und Passwort verwendet hat und für die Route keine Authentifizierung mehr eingerichtet ist, gib die Zugangsdaten in der Authentifizierungseinstellung der Route erneut ein
- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit die QR-Code-Prüfungen bewertet werden

**Sicherheit**

- Mandantenadministratoren sehen keine Konten, Frei/Belegt-Zeiten oder Arbeitszeiten anderer Mandanten mehr
- Wird ein Konto in einen anderen Mandanten verschoben, werden seine Freigaben mit Konten außerhalb des neuen Mandanten entfernt. Freigaben aus früheren Verschiebungen muss ihr Eigentümer entfernen
- Ausgehende E-Mails an Domains mit erzwungener MTA-STS-Richtlinie prüfen immer das Zertifikat des empfangenden Servers
- HTTP-Trace-Protokolle schwärzen Autorisierungsdaten und Cookies in Anfrage-Headern
- Sieve-Filter und Nachrichtenverarbeitung sind gegen übergroße oder langsame Eingaben gehärtet

**Fehlerbehebungen**

- Antwortlinks in Kalendereinladungen, die vor 1.3.0 verschickt wurden, funktionieren wieder bis zu ihrem Ablauf (standardmäßig 90 Tage)
- Antworten aus Apple Kalender aktualisieren den Termin des Organisators
- Eine deaktivierte Domain empfängt keine E-Mails mehr, und ihre Konten können sich nicht mehr anmelden
- Outlook im Cache-Modus verpasst keine neuen Kalendertermine und Aufgaben mehr
- Geburtstage und Daten von Kontakten behalten ihren Tag
- Kalender erlauben standardmäßig bis zu 100 statt 20 Teilnehmer pro Termin
- In der Webkonsole verwirft Speichern keinen Wert mehr, der gerade eingegeben wird

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.1)`,
    pl_PL: `Zaktualizowano Stalwart do wersji 1.3.1, a jego konsolę internetową do 2.3.1.

**Przed aktualizacją**

- Przepisz wyrażenia regularne w filtrach Sieve użytkowników, które korzystają z asercji sprawdzających wprzód lub wstecz, odwołań wstecznych albo grup atomowych. Te wzorce mogą przestać pasować po aktualizacji

**Po aktualizacji z wersji starszej niż 1.3.0**

- Jeśli używałeś własnego adresu URL odpowiedzi, ustaw **Publiczny URL** w [Stronach publicznych](https://stalw.art/docs/collaboration/public-pages/) na jego bazowy adres HTTPS bez ścieżki odpowiedzi. Jest to też domyślny adres bazowy linków do rezerwacji i ankiet
- Jeśli katalog OpenID Connect był oznaczony jako zaufany dostawca, dodaj nazwę hosta lub adres jego wystawcy do ustawienia systemowego Tenant Trusted Destinations

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekaźnik poczty wychodzącej używał nazwy użytkownika i hasła, a trasa nie ma już skonfigurowanego uwierzytelniania, wprowadź ponownie dane logowania w ustawieniu uwierzytelniania trasy
- W konsoli internetowej uruchom zadanie konserwacji filtra spamu, które aktualizuje reguły, aby kontrole kodów QR były punktowane

**Bezpieczeństwo**

- Administratorzy dzierżawy nie widzą już kont, dostępności ani godzin pracy innych dzierżaw
- Przeniesienie konta do innej dzierżawy usuwa jego udostępnienia kontom spoza nowej dzierżawy. Udostępnienia pozostałe po wcześniejszych przeniesieniach musi usunąć ich właściciel
- Poczta wychodząca do domen z wymuszoną polityką MTA-STS zawsze weryfikuje certyfikat serwera odbiorcy
- Dzienniki śledzenia HTTP ukrywają dane autoryzacji i ciasteczka w nagłówkach żądań
- Wzmocniono filtry Sieve i analizę wiadomości przed zbyt dużymi lub powolnymi danymi

**Poprawki**

- Linki odpowiedzi w zaproszeniach kalendarza wysłanych przed 1.3.0 znów działają do czasu wygaśnięcia (domyślnie 90 dni)
- Odpowiedzi z Kalendarza Apple aktualizują wydarzenie organizatora
- Wyłączenie domeny blokuje teraz odbiór poczty i logowanie jej kont
- Outlook w trybie buforowanym nie pomija już nowych wydarzeń i zadań
- Urodziny i daty kontaktów zachowują dzień
- Kalendarze domyślnie pozwalają na 100 uczestników wydarzenia zamiast 20
- W konsoli internetowej przycisk Zapisz nie pomija już wartości, która jest jeszcze wpisywana

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.1)`,
    fr_FR: `Stalwart mis à jour vers 1.3.1 et sa console web vers 2.3.1.

**Avant la mise à jour**

- Réécrivez les expressions régulières des filtres Sieve des utilisateurs qui emploient des assertions avant ou arrière, des références arrière ou des groupes atomiques. Ces motifs risquent de ne plus trouver de correspondance après la mise à jour

**Après une mise à jour depuis une version antérieure à 1.3.0**

- Si vous utilisiez une URL de réponse personnalisée, réglez l’**URL publique** dans [Pages publiques](https://stalw.art/docs/collaboration/public-pages/) sur son adresse HTTPS de base sans le chemin de réponse. Elle sert aussi d’adresse de base par défaut pour les liens de réservation et de sondage
- Si un annuaire OpenID Connect était marqué comme fournisseur de confiance, ajoutez le nom d'hôte ou l'adresse de son émetteur au réglage système Tenant Trusted Destinations

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si le relais sortant utilisait un nom d'utilisateur et un mot de passe et que sa route n'a plus d'authentification configurée, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route
- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les vérifications des codes QR soient notées

**Sécurité**

- Les administrateurs d'un locataire ne voient plus les comptes, disponibilités ni horaires de travail des autres locataires
- Déplacer un compte vers un autre locataire supprime ses partages avec des comptes extérieurs au nouveau locataire. Les partages restant de déplacements antérieurs doivent être supprimés par leur propriétaire
- Le courrier sortant vers les domaines dotés d'une politique MTA-STS imposée vérifie toujours le certificat du serveur destinataire
- Les journaux de trace HTTP masquent les données d’authentification et les cookies dans les en-têtes des requêtes
- Filtres Sieve et analyse des messages renforcés contre les entrées démesurées ou lentes

**Corrections**

- Les liens de réponse des invitations de calendrier envoyées avant 1.3.0 fonctionnent de nouveau jusqu'à leur expiration (90 jours par défaut)
- Les réponses d'Apple Calendrier mettent à jour l'événement de l'organisateur
- Désactiver un domaine l'empêche désormais de recevoir du courrier et ses comptes de se connecter
- Outlook en mode mis en cache ne manque plus les nouveaux événements et tâches
- Les anniversaires et dates des contacts conservent leur jour
- Les calendriers acceptent par défaut jusqu'à 100 participants par événement, au lieu de 20
- Dans la console web, Enregistrer ne perd plus une valeur en cours de saisie

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.1)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
