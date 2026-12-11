import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.2.4:1',
  // Keep the pre-1.2.2 steps while an update can skip 1.2.2's release notes.
  releaseNotes: {
    en_US: `Stalwart stops without waiting for a running health check to finish.

**After updating from a version older than 1.2.2**

- If your outgoing relay used a username and password and the route no longer has authentication configured, re-enter the credentials in the route's Authentication setting
- In the web console, run a spam filter maintenance task that updates the rules, so the QR code checks are scored`,
    es_ES: `Stalwart se detiene sin esperar a que termine una comprobación de estado en curso.

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si tu servidor de reenvío usaba un usuario y una contraseña y la ruta ya no tiene autenticación configurada, vuelve a introducir las credenciales en el ajuste de autenticación de la ruta
- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que se puntúen las comprobaciones de códigos QR`,
    de_DE: `Stalwart wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.

**Nach einem Update von einer Version vor 1.2.2**

- Wenn dein ausgehendes Relay einen Benutzernamen und ein Passwort verwendete und in der Route keine Authentifizierung mehr eingestellt ist, gib die Zugangsdaten dort erneut ein
- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit die QR-Code-Prüfungen bewertet werden`,
    pl_PL: `Stalwart zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekaźnik poczty wychodzącej używał nazwy użytkownika i hasła, a trasa nie ma już skonfigurowanego uwierzytelniania, wprowadź te dane ponownie w ustawieniach uwierzytelniania trasy
- W konsoli internetowej uruchom zadanie konserwacji filtra spamu aktualizujące reguły, aby kontrole kodów QR były punktowane`,
    fr_FR: `Stalwart s’arrête sans attendre la fin d’une vérification d’état en cours.

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si le relais sortant utilisait un nom d'utilisateur et un mot de passe et que sa route n'a plus d'authentification configurée, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route
- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les vérifications des codes QR soient notées`,
  },
  migrations: {},
})
