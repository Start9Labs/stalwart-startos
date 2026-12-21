import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.3.2:0',
  // Keep the pre-1.3.0 and pre-1.2.2 steps while an update can skip those versions' release notes.
  releaseNotes: {
    en_US: `Updated Stalwart to 1.3.2.

**Before updating from a version older than 1.3.1**

- Rewrite any regular expressions in user Sieve filters that use lookarounds, backreferences or atomic groups. These patterns can stop matching after the update

**After updating**

- In the web console, run a spam filter maintenance task that updates the rules, so links rewritten by services such as Microsoft Defender Safe Links are checked for phishing by their original destination
- New Outlook for Mac shows blank subjects and previews for messages it had already cached until its cache is rebuilt

**After updating from a version older than 1.3.0**

- If you used a custom RSVP URL, set the **Public URL** in [Public Pages](https://stalw.art/docs/collaboration/public-pages/) to its base HTTPS address without the RSVP path. This is also the default base address for booking and poll links
- If an OpenID Connect directory was marked as a trusted provider, add its issuer's host name or address to the Tenant Trusted Destinations system setting

**After updating from a version older than 1.2.2**

- If your outgoing relay used a username and password and the route no longer has authentication configured, re-enter the credentials in the route's Authentication setting

**Features**

- Attendees can propose a new time for a meeting, including from Outlook, EWS clients and ActiveSync devices
- Outlook, EWS clients and ActiveSync devices can add, read and remove files on calendar items and tasks
- Outlook for Mac can schedule sends and save and send replies and forwards
- Users can list, wipe and remove their ActiveSync devices

**Security**

- App passwords and API keys created for another account are checked against that account's permissions
- Dynamically registered clients that ask for full access must sign in through the browser
- Hardened Sieve filters and the calendar and contact parsers against oversized or malformed input

**Fixes**

- New Outlook for Mac syncs and receives new mail
- A message to an unknown local recipient is delivered to the other recipients, and the sender gets a non-delivery report
- Many fixes to meeting invitations, replies and recurring events across Outlook, ActiveSync, CalDAV and JMAP

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.2)`,
    es_ES: `Stalwart actualizado a 1.3.2.

**Antes de actualizar desde una versión anterior a la 1.3.1**

- Reescribe las expresiones regulares de los filtros Sieve de usuario que usen aserciones de búsqueda hacia delante o hacia atrás, referencias hacia atrás o grupos atómicos. Esos patrones pueden dejar de coincidir tras la actualización

**Después de actualizar**

- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que los enlaces reescritos por servicios como Microsoft Defender Safe Links se comprueben contra phishing según su destino original
- El nuevo Outlook para Mac muestra vacíos el asunto y la vista previa de los mensajes que ya tenía en caché hasta que se reconstruya su caché

**Después de actualizar desde una versión anterior a la 1.3.0**

- Si usabas una URL de respuesta personalizada, configura la **URL pública** en [Páginas públicas](https://stalw.art/docs/collaboration/public-pages/) con su dirección HTTPS base sin la ruta de respuesta. Esta también será la dirección base predeterminada de los enlaces de reserva y encuesta
- Si un directorio OpenID Connect estaba marcado como proveedor de confianza, añade el nombre de host o la dirección de su emisor al ajuste del sistema Tenant Trusted Destinations

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si tu servidor de reenvío usaba un usuario y una contraseña y la ruta ya no tiene autenticación configurada, vuelve a introducir las credenciales en el ajuste de autenticación de la ruta

**Novedades**

- Los asistentes pueden proponer una nueva hora para una reunión, también desde Outlook, clientes EWS y dispositivos ActiveSync
- Outlook, los clientes EWS y los dispositivos ActiveSync pueden añadir, leer y quitar archivos en eventos y tareas
- Outlook para Mac puede programar envíos y guardar y enviar respuestas y reenvíos
- Los usuarios pueden listar, borrar remotamente y quitar sus dispositivos ActiveSync

**Seguridad**

- Las contraseñas de aplicación y claves de API creadas para otra cuenta se comprueban con los permisos de esa cuenta
- Los clientes registrados dinámicamente que piden acceso completo deben iniciar sesión desde el navegador
- Filtros Sieve y analizadores de calendarios y contactos reforzados frente a entradas enormes o mal formadas

**Correcciones**

- El nuevo Outlook para Mac sincroniza y recibe el correo nuevo
- Un mensaje a un destinatario local desconocido se entrega al resto de destinatarios y el remitente recibe un aviso de no entrega
- Muchas correcciones en invitaciones, respuestas y eventos periódicos en Outlook, ActiveSync, CalDAV y JMAP

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.2)`,
    de_DE: `Stalwart auf 1.3.2 aktualisiert.

**Vor dem Update von einer Version vor 1.3.1**

- Passe reguläre Ausdrücke in Sieve-Filtern von Benutzern an, wenn sie Lookarounds, Rückreferenzen oder atomare Gruppen verwenden. Solche Muster können nach dem Update keine Treffer mehr liefern

**Nach dem Update**

- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit von Diensten wie Microsoft Defender Safe Links umgeschriebene Links anhand ihres ursprünglichen Ziels auf Phishing geprüft werden
- Das neue Outlook für Mac zeigt für bereits zwischengespeicherte Nachrichten Betreff und Vorschau leer an, bis sein Cache neu aufgebaut ist

**Nach dem Update von einer Version vor 1.3.0**

- Falls du eine eigene Antwort-URL genutzt hast, setze die **Öffentliche URL** unter [Öffentliche Seiten](https://stalw.art/docs/collaboration/public-pages/) auf deren HTTPS-Basisadresse ohne den Antwortpfad. Sie dient auch als Standard-Basisadresse für Buchungs- und Umfragelinks
- Falls ein OpenID-Connect-Verzeichnis als vertrauenswürdiger Anbieter markiert war, füge den Hostnamen oder die Adresse seines Ausstellers zur Systemeinstellung Tenant Trusted Destinations hinzu

**Nach dem Update von einer Version vor 1.2.2**

- Falls dein ausgehendes Relay Benutzername und Passwort verwendet hat und für die Route keine Authentifizierung mehr eingerichtet ist, gib die Zugangsdaten in der Authentifizierungseinstellung der Route erneut ein

**Neue Funktionen**

- Teilnehmer können eine neue Zeit für eine Besprechung vorschlagen, auch aus Outlook, EWS-Clients und ActiveSync-Geräten
- Outlook, EWS-Clients und ActiveSync-Geräte können Dateien an Terminen und Aufgaben hinzufügen, lesen und entfernen
- Outlook für Mac kann Sendungen planen sowie Antworten und Weiterleitungen speichern und senden
- Benutzer können ihre ActiveSync-Geräte auflisten, fernlöschen und entfernen

**Sicherheit**

- App-Passwörter und API-Schlüssel, die für ein anderes Konto erstellt werden, werden gegen die Berechtigungen dieses Kontos geprüft
- Dynamisch registrierte Clients, die vollen Zugriff anfordern, müssen sich über den Browser anmelden
- Sieve-Filter sowie Kalender- und Kontaktparser sind gegen übergroße oder fehlerhafte Eingaben gehärtet

**Fehlerbehebungen**

- Das neue Outlook für Mac synchronisiert und empfängt neue E-Mails
- Eine Nachricht an einen unbekannten lokalen Empfänger wird den übrigen Empfängern zugestellt, und der Absender erhält einen Unzustellbarkeitsbericht
- Viele Fehlerbehebungen bei Einladungen, Antworten und Serienterminen in Outlook, ActiveSync, CalDAV und JMAP

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.2)`,
    pl_PL: `Zaktualizowano Stalwart do wersji 1.3.2.

**Przed aktualizacją z wersji starszej niż 1.3.1**

- Przepisz wyrażenia regularne w filtrach Sieve użytkowników, które korzystają z asercji sprawdzających wprzód lub wstecz, odwołań wstecznych albo grup atomowych. Te wzorce mogą przestać pasować po aktualizacji

**Po aktualizacji**

- W konsoli internetowej uruchom zadanie konserwacji filtra spamu, które aktualizuje reguły, aby linki przepisane przez usługi takie jak Microsoft Defender Safe Links były sprawdzane pod kątem phishingu według ich pierwotnego celu
- Nowy Outlook dla Maca pokazuje puste tematy i podglądy wiadomości, które miał już w pamięci podręcznej, dopóki jej nie odbuduje

**Po aktualizacji z wersji starszej niż 1.3.0**

- Jeśli używałeś własnego adresu URL odpowiedzi, ustaw **Publiczny URL** w [Stronach publicznych](https://stalw.art/docs/collaboration/public-pages/) na jego bazowy adres HTTPS bez ścieżki odpowiedzi. Jest to też domyślny adres bazowy linków do rezerwacji i ankiet
- Jeśli katalog OpenID Connect był oznaczony jako zaufany dostawca, dodaj nazwę hosta lub adres jego wystawcy do ustawienia systemowego Tenant Trusted Destinations

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekaźnik poczty wychodzącej używał nazwy użytkownika i hasła, a trasa nie ma już skonfigurowanego uwierzytelniania, wprowadź ponownie dane logowania w ustawieniu uwierzytelniania trasy

**Nowości**

- Uczestnicy mogą zaproponować nowy termin spotkania, także z Outlooka, klientów EWS i urządzeń ActiveSync
- Outlook, klienci EWS i urządzenia ActiveSync mogą dodawać, odczytywać i usuwać pliki w wydarzeniach i zadaniach
- Outlook dla Maca może planować wysyłkę oraz zapisywać i wysyłać odpowiedzi i przekazania
- Użytkownicy mogą wyświetlać, zdalnie czyścić i usuwać swoje urządzenia ActiveSync

**Bezpieczeństwo**

- Hasła aplikacji i klucze API tworzone dla innego konta są sprawdzane względem uprawnień tego konta
- Dynamicznie rejestrowani klienci żądający pełnego dostępu muszą logować się przez przeglądarkę
- Wzmocniono filtry Sieve oraz parsery kalendarzy i kontaktów przed zbyt dużymi lub błędnymi danymi

**Poprawki**

- Nowy Outlook dla Maca synchronizuje i odbiera nową pocztę
- Wiadomość do nieznanego odbiorcy lokalnego trafia do pozostałych odbiorców, a nadawca otrzymuje raport o niedoręczeniu
- Wiele poprawek zaproszeń, odpowiedzi i wydarzeń cyklicznych w Outlooku, ActiveSync, CalDAV i JMAP

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.2)`,
    fr_FR: `Stalwart mis à jour vers 1.3.2.

**Avant une mise à jour depuis une version antérieure à 1.3.1**

- Réécrivez les expressions régulières des filtres Sieve des utilisateurs qui emploient des assertions avant ou arrière, des références arrière ou des groupes atomiques. Ces motifs risquent de ne plus trouver de correspondance après la mise à jour

**Après la mise à jour**

- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les liens réécrits par des services comme Microsoft Defender Safe Links soient vérifiés contre l’hameçonnage selon leur destination d’origine
- Le nouvel Outlook pour Mac affiche vides l’objet et l’aperçu des messages qu’il avait déjà en cache jusqu’à la reconstruction de son cache

**Après une mise à jour depuis une version antérieure à 1.3.0**

- Si vous utilisiez une URL de réponse personnalisée, réglez l’**URL publique** dans [Pages publiques](https://stalw.art/docs/collaboration/public-pages/) sur son adresse HTTPS de base sans le chemin de réponse. Elle sert aussi d’adresse de base par défaut pour les liens de réservation et de sondage
- Si un annuaire OpenID Connect était marqué comme fournisseur de confiance, ajoutez le nom d'hôte ou l'adresse de son émetteur au réglage système Tenant Trusted Destinations

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si le relais sortant utilisait un nom d'utilisateur et un mot de passe et que sa route n'a plus d'authentification configurée, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route

**Nouveautés**

- Les participants peuvent proposer un nouvel horaire pour une réunion, y compris depuis Outlook, les clients EWS et les appareils ActiveSync
- Outlook, les clients EWS et les appareils ActiveSync peuvent ajouter, lire et supprimer des fichiers sur les événements et les tâches
- Outlook pour Mac peut programmer des envois et enregistrer et envoyer des réponses et des transferts
- Les utilisateurs peuvent lister, effacer à distance et supprimer leurs appareils ActiveSync

**Sécurité**

- Les mots de passe d’application et clés d’API créés pour un autre compte sont vérifiés selon les autorisations de ce compte
- Les clients enregistrés dynamiquement qui demandent un accès complet doivent se connecter via le navigateur
- Filtres Sieve et analyseurs de calendriers et de contacts renforcés contre les entrées démesurées ou mal formées

**Corrections**

- Le nouvel Outlook pour Mac synchronise et reçoit le nouveau courrier
- Un message envoyé à un destinataire local inconnu est remis aux autres destinataires et l’expéditeur reçoit un avis de non-remise
- Nombreuses corrections des invitations, réponses et événements récurrents dans Outlook, ActiveSync, CalDAV et JMAP

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.3.2)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
