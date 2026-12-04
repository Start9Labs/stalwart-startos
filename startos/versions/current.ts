import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.2.3:0',
  // Keep the pre-1.2.2 steps while an update can skip 1.2.2's release notes.
  releaseNotes: {
    en_US: `Updated Stalwart to 1.2.3.

**After updating from a version older than 1.2.2**

- If you relay outgoing mail through another server with a username and password, enter those credentials again in the relay route's Authentication setting
- In the web console, run a spam filter maintenance task that updates the rules, so the QR code checks are scored

**Features**

- Deleted calendar events, contacts, files and Sieve scripts are archived and can be restored
- Users can send from sub-addresses of their own addresses, such as jane+shop@example.com
- Outlook for Mac can view and change folder sharing

**Security**

- App passwords, API keys and roles are enforced for creating, changing and deleting items over Exchange and ActiveSync
- Open sessions end when their app password or API key expires or their sign-in grant is revoked
- Oversized reports and crafted PDF attachments can no longer exhaust the server's memory

**Fixes**

- Apple Mail no longer drops the connection when fetching large messages
- Classic Outlook can accept meeting requests
- Web console: no longer crashes when the browser translates the page, and Save is enabled as soon as a field is edited

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.3)`,
    es_ES: `Stalwart actualizado a 1.2.3.

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si reenvías el correo saliente a través de otro servidor con usuario y contraseña, vuelve a introducir esas credenciales en el ajuste de autenticación de la ruta de reenvío
- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que se puntúen las comprobaciones de códigos QR

**Novedades**

- Los eventos de calendario, contactos, archivos y scripts Sieve eliminados se archivan y se pueden restaurar
- Los usuarios pueden enviar desde subdirecciones de sus propias direcciones, como jane+shop@example.com
- Outlook para Mac puede ver y cambiar el uso compartido de carpetas

**Seguridad**

- Los permisos de contraseñas de aplicación, claves de API y roles se aplican al crear, cambiar y eliminar elementos por Exchange y ActiveSync
- Las sesiones abiertas terminan cuando su contraseña de aplicación o clave de API caduca o se revoca su autorización de inicio de sesión
- Los informes de tamaño excesivo y los adjuntos PDF manipulados ya no pueden agotar la memoria del servidor

**Correcciones**

- Apple Mail ya no pierde la conexión al descargar mensajes grandes
- Outlook clásico puede aceptar convocatorias de reunión
- Consola web: ya no falla cuando el navegador traduce la página, y Guardar se activa en cuanto se edita un campo

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.3)`,
    de_DE: `Stalwart auf 1.2.3 aktualisiert.

**Nach einem Update von einer Version vor 1.2.2**

- Wenn du ausgehende Mails über einen anderen Server mit Benutzername und Passwort weiterleitest, gib diese Zugangsdaten in der Authentifizierungseinstellung der Relay-Route erneut ein
- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit die QR-Code-Prüfungen bewertet werden

**Neuerungen**

- Gelöschte Kalendertermine, Kontakte, Dateien und Sieve-Skripte werden archiviert und lassen sich wiederherstellen
- Benutzer können von Unteradressen ihrer eigenen Adressen senden, etwa jane+shop@example.com
- Outlook für Mac kann die Ordnerfreigabe anzeigen und ändern

**Sicherheit**

- Die Berechtigungen von App-Passwörtern, API-Schlüsseln und Rollen gelten beim Erstellen, Ändern und Löschen über Exchange und ActiveSync
- Offene Sitzungen enden, wenn ihr App-Passwort oder API-Schlüssel abläuft oder ihre Anmeldefreigabe widerrufen wird
- Übergroße Berichte und manipulierte PDF-Anhänge können den Speicher des Servers nicht mehr erschöpfen

**Korrekturen**

- Apple Mail verliert beim Abrufen großer Nachrichten nicht mehr die Verbindung
- Klassisches Outlook kann Besprechungsanfragen annehmen
- Webkonsole: stürzt nicht mehr ab, wenn der Browser die Seite übersetzt, und Speichern ist aktiv, sobald ein Feld bearbeitet wird

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.3)`,
    pl_PL: `Zaktualizowano Stalwart do 1.2.3.

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekazujesz pocztę wychodzącą przez inny serwer z nazwą użytkownika i hasłem, wprowadź te dane ponownie w ustawieniu uwierzytelniania trasy przekazywania
- W konsoli internetowej uruchom zadanie konserwacji filtra spamu aktualizujące reguły, aby kontrole kodów QR były punktowane

**Nowości**

- Usunięte wydarzenia kalendarza, kontakty, pliki i skrypty Sieve są archiwizowane i można je przywrócić
- Użytkownicy mogą wysyłać z podadresów własnych adresów, np. jane+shop@example.com
- Outlook dla Maca może wyświetlać i zmieniać udostępnianie folderów

**Bezpieczeństwo**

- Uprawnienia haseł aplikacji, kluczy API i ról obowiązują przy tworzeniu, zmienianiu i usuwaniu elementów przez Exchange i ActiveSync
- Otwarte sesje kończą się, gdy ich hasło aplikacji lub klucz API wygaśnie albo zostanie cofnięta ich zgoda logowania
- Zbyt duże raporty i spreparowane załączniki PDF nie mogą już wyczerpać pamięci serwera

**Poprawki**

- Apple Mail nie traci już połączenia przy pobieraniu dużych wiadomości
- Klasyczny Outlook może akceptować zaproszenia na spotkania
- Konsola internetowa: nie ulega już awarii, gdy przeglądarka tłumaczy stronę, a Zapisz jest aktywne od razu po edycji pola

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.3)`,
    fr_FR: `Stalwart mis à jour vers 1.2.3.

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si vous relayez le courrier sortant via un autre serveur avec un nom d'utilisateur et un mot de passe, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route de relais
- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les vérifications des codes QR soient notées

**Nouveautés**

- Les événements de calendrier, contacts, fichiers et scripts Sieve supprimés sont archivés et peuvent être restaurés
- Les utilisateurs peuvent envoyer depuis des sous-adresses de leurs propres adresses, comme jane+shop@example.com
- Outlook pour Mac peut afficher et modifier le partage des dossiers

**Sécurité**

- Les autorisations des mots de passe d'application, des clés d'API et des rôles s'appliquent à la création, la modification et la suppression d'éléments via Exchange et ActiveSync
- Les sessions ouvertes prennent fin lorsque leur mot de passe d'application ou leur clé d'API expire ou que leur autorisation de connexion est révoquée
- Les rapports surdimensionnés et les pièces jointes PDF piégées ne peuvent plus épuiser la mémoire du serveur

**Corrections**

- Apple Mail ne perd plus la connexion lors de la récupération de messages volumineux
- Outlook classique peut accepter les invitations à des réunions
- Console web : ne plante plus lorsque le navigateur traduit la page, et Enregistrer est activé dès qu'un champ est modifié

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.3)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
