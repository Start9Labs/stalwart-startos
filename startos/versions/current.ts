import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { updateRolePermissions } from '../maintenance'

export const current = VersionInfo.of({
  version: '1.4.0:0',
  // Keep the steps for older versions while an update can skip those versions' release notes.
  releaseNotes: {
    en_US: `Updated Stalwart to 1.4.0.

**Before updating**

- Review any customized default roles. The update restores missing default permissions introduced after Stalwart 1.0, including ones you removed. Use **Disabled Permissions** for permissions the role must explicitly deny. See [Default roles on upgraded servers](https://stalw.art/docs/auth/authorization/permissions/#default-roles-on-upgraded-servers)

**Before updating from a version older than 1.3.1**

- Rewrite any regular expressions in user Sieve filters that use lookarounds, backreferences or atomic groups. These patterns can stop matching after the update

**After updating**

- If you use MTA hooks or milters, check any that answer with a disconnect or shutdown: they now close the session at every stage
- If a rule compares the local IP address with \`::\` or \`0.0.0.0\`, change it to the address clients connect to
- Alerts on failed sign-ins may need a lower threshold, because requests without credentials are no longer counted
- If you shared a calendar as "edit all, delete none" from Outlook, set deletion to "none" again; the other user could delete whole events
- Contact time zones, organization names and phone numbers lost when a contact was changed by a JMAP app have to be entered again

**After updating from a version older than 1.3.2**

- In the web console, run a spam filter maintenance task that updates the rules, so links rewritten by services such as Microsoft Defender Safe Links are checked for phishing by their original destination
- New Outlook for Mac shows blank subjects and previews for messages it had already cached until its cache is rebuilt

**After updating from a version older than 1.3.0**

- If you used a custom RSVP URL, set the **Public URL** in [Public Pages](https://stalw.art/docs/collaboration/public-pages/) to its base HTTPS address without the RSVP path. This is also the default base address for booking and poll links
- If an OpenID Connect directory was marked as a trusted provider, add its issuer's host name or address to the Tenant Trusted Destinations system setting

**After updating from a version older than 1.2.2**

- If your outgoing relay used a username and password and the route no longer has authentication configured, re-enter the credentials in the route's Authentication setting

**Features**

- Calendar links: users can publish a calendar as a read-only internet calendar at a secret address, under **Scheduling › Calendar Links** in the Account Manager
- OpenPGP Web Key Directory, off by default, so others can find your users' public keys
- Outlook for Windows gets an archive folder, and its Archive button uses it

**Security**

- Outgoing mail to servers verified with DANE can no longer be intercepted by a server presenting a copied certificate
- Mail is no longer sent unencrypted when the recipient's domain requires TLS
- Hidden guest lists, shared calendar rights and file locks are enforced more strictly

**Fixes**

- Changing a contact no longer loses or mixes up its details
- Guests' answers to meeting invitations are no longer lost, and all-day events no longer move
- Sieve redirects of vacation replies, bounces and contact form messages work again
- Moving and copying folders, calendars and address books over WebDAV no longer loses contents
- Outlook's POP3 sign-in no longer risks getting your IP address blocked

[Full release notes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.4.0)`,
    es_ES: `Stalwart actualizado a 1.4.0.

**Antes de actualizar**

- Revisa los roles predeterminados que hayas personalizado. La actualización restablece los permisos predeterminados que falten y que se introdujeron después de Stalwart 1.0, incluidos los que hayas quitado. Usa **Disabled Permissions** para los permisos que el rol deba denegar expresamente. Consulta [Roles predeterminados en servidores actualizados](https://stalw.art/docs/auth/authorization/permissions/#default-roles-on-upgraded-servers)

**Antes de actualizar desde una versión anterior a la 1.3.1**

- Reescribe las expresiones regulares de los filtros Sieve de usuario que usen aserciones de búsqueda hacia delante o hacia atrás, referencias hacia atrás o grupos atómicos. Esos patrones pueden dejar de coincidir tras la actualización

**Después de actualizar**

- Si usas hooks MTA o milters, revisa los que respondan con una desconexión o un cierre: ahora cierran la sesión en todas las etapas
- Si una regla compara la dirección IP local con \`::\` o \`0.0.0.0\`, cámbiala por la dirección a la que se conectan los clientes
- Las alertas de inicios de sesión fallidos pueden necesitar un umbral más bajo, porque ya no se cuentan las solicitudes sin credenciales
- Si compartiste un calendario desde Outlook con permiso para editar todo y no eliminar nada, vuelve a poner la eliminación en "ninguno"; el otro usuario podía eliminar eventos completos
- Las zonas horarias, los nombres de organización y los números de teléfono que se perdieron al modificar un contacto con una aplicación JMAP deben introducirse de nuevo

**Después de actualizar desde una versión anterior a la 1.3.2**

- En la consola web, ejecuta una tarea de mantenimiento del filtro de spam que actualice las reglas, para que los enlaces reescritos por servicios como Microsoft Defender Safe Links se comprueben contra phishing según su destino original
- El nuevo Outlook para Mac muestra vacíos el asunto y la vista previa de los mensajes que ya tenía en caché hasta que se reconstruya su caché

**Después de actualizar desde una versión anterior a la 1.3.0**

- Si usabas una URL de respuesta personalizada, configura la **URL pública** en [Páginas públicas](https://stalw.art/docs/collaboration/public-pages/) con su dirección HTTPS base sin la ruta de respuesta. Esta también será la dirección base predeterminada de los enlaces de reserva y encuesta
- Si un directorio OpenID Connect estaba marcado como proveedor de confianza, añade el nombre de host o la dirección de su emisor al ajuste del sistema Tenant Trusted Destinations

**Después de actualizar desde una versión anterior a la 1.2.2**

- Si tu servidor de reenvío usaba un usuario y una contraseña y la ruta ya no tiene autenticación configurada, vuelve a introducir las credenciales en el ajuste de autenticación de la ruta

**Novedades**

- Enlaces de calendario: los usuarios pueden publicar un calendario como calendario de Internet de solo lectura en una dirección secreta, en **Scheduling › Calendar Links** del gestor de cuentas
- Web Key Directory de OpenPGP, desactivado de forma predeterminada, para que otros encuentren las claves públicas de tus usuarios
- Outlook para Windows obtiene una carpeta de archivo, y su botón Archivar la usa

**Seguridad**

- Un servidor que presente un certificado copiado ya no puede interceptar el correo saliente hacia servidores verificados con DANE
- El correo ya no se envía sin cifrar cuando el dominio del destinatario exige TLS
- Las listas de invitados ocultas, los permisos de calendarios compartidos y los bloqueos de archivos se aplican con más rigor

**Correcciones**

- Modificar un contacto ya no pierde ni mezcla sus datos
- Las respuestas de los invitados a reuniones ya no se pierden y los eventos de todo el día ya no se desplazan
- Vuelven a funcionar las redirecciones Sieve de respuestas de vacaciones, rebotes y mensajes de formularios de contacto
- Mover y copiar carpetas, calendarios y libretas de direcciones por WebDAV ya no pierde contenido
- El inicio de sesión POP3 de Outlook ya no puede provocar el bloqueo de tu dirección IP

[Notas completas de la versión](https://github.com/stalwartlabs/stalwart/releases/tag/v1.4.0)`,
    de_DE: `Stalwart auf 1.4.0 aktualisiert.

**Vor dem Update**

- Prüfe deine angepassten Standardrollen. Das Update stellt fehlende Standardberechtigungen wieder her, die nach Stalwart 1.0 eingeführt wurden. Das gilt auch für Berechtigungen, die du entfernt hast. Nutze **Disabled Permissions** für Berechtigungen, die die Rolle ausdrücklich verweigern soll. Siehe [Standardrollen auf aktualisierten Servern](https://stalw.art/docs/auth/authorization/permissions/#default-roles-on-upgraded-servers)

**Vor dem Update von einer Version vor 1.3.1**

- Passe reguläre Ausdrücke in Sieve-Filtern von Benutzern an, wenn sie Lookarounds, Rückreferenzen oder atomare Gruppen verwenden. Solche Muster können nach dem Update keine Treffer mehr liefern

**Nach dem Update**

- Falls du MTA-Hooks oder Milter nutzt, prüfe alle, die mit einem Verbindungsabbruch oder Shutdown antworten: Sie beenden die Sitzung jetzt in jeder Phase
- Falls eine Regel die lokale IP-Adresse mit \`::\` oder \`0.0.0.0\` vergleicht, ändere sie auf die Adresse, mit der sich Clients verbinden
- Warnungen zu fehlgeschlagenen Anmeldungen brauchen eventuell einen niedrigeren Schwellenwert, da Anfragen ohne Zugangsdaten nicht mehr gezählt werden
- Falls du einen Kalender aus Outlook mit den Rechten "alles bearbeiten, nichts löschen" freigegeben hast, setze das Löschen erneut auf "keine"; der andere Benutzer konnte ganze Termine löschen
- Zeitzonen, Organisationsnamen und Telefonnummern, die beim Ändern eines Kontakts mit einer JMAP-App verloren gingen, müssen neu eingegeben werden

**Nach dem Update von einer Version vor 1.3.2**

- Führe in der Webkonsole eine Wartungsaufgabe des Spamfilters aus, die die Regeln aktualisiert, damit von Diensten wie Microsoft Defender Safe Links umgeschriebene Links anhand ihres ursprünglichen Ziels auf Phishing geprüft werden
- Das neue Outlook für Mac zeigt für bereits zwischengespeicherte Nachrichten Betreff und Vorschau leer an, bis sein Cache neu aufgebaut ist

**Nach dem Update von einer Version vor 1.3.0**

- Falls du eine eigene Antwort-URL genutzt hast, setze die **Öffentliche URL** unter [Öffentliche Seiten](https://stalw.art/docs/collaboration/public-pages/) auf deren HTTPS-Basisadresse ohne den Antwortpfad. Sie dient auch als Standard-Basisadresse für Buchungs- und Umfragelinks
- Falls ein OpenID-Connect-Verzeichnis als vertrauenswürdiger Anbieter markiert war, füge den Hostnamen oder die Adresse seines Ausstellers zur Systemeinstellung Tenant Trusted Destinations hinzu

**Nach dem Update von einer Version vor 1.2.2**

- Falls dein ausgehendes Relay Benutzername und Passwort verwendet hat und für die Route keine Authentifizierung mehr eingerichtet ist, gib die Zugangsdaten in der Authentifizierungseinstellung der Route erneut ein

**Neue Funktionen**

- Kalenderlinks: Benutzer können einen Kalender als schreibgeschützten Internetkalender unter einer geheimen Adresse veröffentlichen, unter **Scheduling › Calendar Links** in der Kontoverwaltung
- OpenPGP Web Key Directory, standardmäßig aus, damit andere die öffentlichen Schlüssel deiner Benutzer finden
- Outlook für Windows erhält einen Archivordner, den die Schaltfläche "Archivieren" nutzt

**Sicherheit**

- Ausgehende E-Mails an mit DANE geprüfte Server können nicht mehr von einem Server mit kopiertem Zertifikat abgefangen werden
- E-Mails werden nicht mehr unverschlüsselt gesendet, wenn die Domain des Empfängers TLS verlangt
- Verborgene Gästelisten, Rechte an geteilten Kalendern und Dateisperren werden strenger durchgesetzt

**Fehlerbehebungen**

- Beim Ändern eines Kontakts gehen keine Angaben mehr verloren oder durcheinander
- Antworten von Gästen auf Besprechungseinladungen gehen nicht mehr verloren, und ganztägige Termine verschieben sich nicht mehr
- Sieve-Weiterleitungen von Abwesenheitsantworten, Unzustellbarkeitsmeldungen und Kontaktformular-Nachrichten funktionieren wieder
- Beim Verschieben und Kopieren von Ordnern, Kalendern und Adressbüchern über WebDAV gehen keine Inhalte mehr verloren
- Die POP3-Anmeldung von Outlook kann nicht mehr zur Sperrung deiner IP-Adresse führen

[Vollständige Versionshinweise](https://github.com/stalwartlabs/stalwart/releases/tag/v1.4.0)`,
    pl_PL: `Zaktualizowano Stalwart do wersji 1.4.0.

**Przed aktualizacją**

- Sprawdź zmodyfikowane role domyślne. Aktualizacja przywraca brakujące uprawnienia domyślne wprowadzone po wersji 1.0 Stalwarta, również te usunięte celowo. Użyj **Disabled Permissions**, aby jawnie odmówić uprawnień w danej roli. Zobacz [Role domyślne na zaktualizowanych serwerach](https://stalw.art/docs/auth/authorization/permissions/#default-roles-on-upgraded-servers)

**Przed aktualizacją z wersji starszej niż 1.3.1**

- Przepisz wyrażenia regularne w filtrach Sieve użytkowników, które korzystają z asercji sprawdzających wprzód lub wstecz, odwołań wstecznych albo grup atomowych. Te wzorce mogą przestać pasować po aktualizacji

**Po aktualizacji**

- Jeśli używasz hooków MTA lub milterów, sprawdź te, które odpowiadają rozłączeniem lub zamknięciem: teraz kończą sesję na każdym etapie
- Jeśli reguła porównuje lokalny adres IP z \`::\` lub \`0.0.0.0\`, zmień ją na adres, z którym łączą się klienci
- Alerty o nieudanych logowaniach mogą wymagać niższego progu, ponieważ żądania bez danych logowania nie są już liczone
- Jeśli udostępniono kalendarz z Outlooka z prawem edycji wszystkiego i bez prawa usuwania, ustaw usuwanie ponownie na "brak"; drugi użytkownik mógł usuwać całe wydarzenia
- Strefy czasowe, nazwy organizacji i numery telefonów utracone przy zmianie kontaktu w aplikacji JMAP trzeba wprowadzić ponownie

**Po aktualizacji z wersji starszej niż 1.3.2**

- W konsoli internetowej uruchom zadanie konserwacji filtra spamu, które aktualizuje reguły, aby linki przepisane przez usługi takie jak Microsoft Defender Safe Links były sprawdzane pod kątem phishingu według ich pierwotnego celu
- Nowy Outlook dla Maca pokazuje puste tematy i podglądy wiadomości, które miał już w pamięci podręcznej, dopóki jej nie odbuduje

**Po aktualizacji z wersji starszej niż 1.3.0**

- Jeśli używałeś własnego adresu URL odpowiedzi, ustaw **Publiczny URL** w [Stronach publicznych](https://stalw.art/docs/collaboration/public-pages/) na jego bazowy adres HTTPS bez ścieżki odpowiedzi. Jest to też domyślny adres bazowy linków do rezerwacji i ankiet
- Jeśli katalog OpenID Connect był oznaczony jako zaufany dostawca, dodaj nazwę hosta lub adres jego wystawcy do ustawienia systemowego Tenant Trusted Destinations

**Po aktualizacji z wersji starszej niż 1.2.2**

- Jeśli przekaźnik poczty wychodzącej używał nazwy użytkownika i hasła, a trasa nie ma już skonfigurowanego uwierzytelniania, wprowadź ponownie dane logowania w ustawieniu uwierzytelniania trasy

**Nowości**

- Linki do kalendarzy: użytkownicy mogą opublikować kalendarz jako internetowy kalendarz tylko do odczytu pod tajnym adresem, w **Scheduling › Calendar Links** w menedżerze konta
- Web Key Directory dla OpenPGP, domyślnie wyłączony, dzięki któremu inni mogą znaleźć klucze publiczne Twoich użytkowników
- Outlook dla Windows otrzymuje folder archiwum, z którego korzysta przycisk Archiwizuj

**Bezpieczeństwo**

- Serwer ze skopiowanym certyfikatem nie może już przechwycić poczty wychodzącej do serwerów sprawdzanych przez DANE
- Poczta nie jest już wysyłana bez szyfrowania, gdy domena odbiorcy wymaga TLS
- Ukryte listy gości, prawa do udostępnionych kalendarzy i blokady plików są ściślej egzekwowane

**Poprawki**

- Zmiana kontaktu nie powoduje już utraty ani pomieszania jego danych
- Odpowiedzi gości na zaproszenia nie giną, a wydarzenia całodniowe się nie przesuwają
- Przekierowania Sieve odpowiedzi urlopowych, zwrotów i wiadomości z formularzy kontaktowych znów działają
- Przenoszenie i kopiowanie folderów, kalendarzy i książek adresowych przez WebDAV nie powoduje już utraty zawartości
- Logowanie POP3 z Outlooka nie grozi już zablokowaniem Twojego adresu IP

[Pełne informacje o wydaniu](https://github.com/stalwartlabs/stalwart/releases/tag/v1.4.0)`,
    fr_FR: `Stalwart mis à jour vers 1.4.0.

**Avant la mise à jour**

- Vérifiez les rôles par défaut que vous avez personnalisés. La mise à jour rétablit les permissions par défaut manquantes introduites après Stalwart 1.0, y compris celles que vous avez retirées. Utilisez **Disabled Permissions** pour les permissions que le rôle doit refuser explicitement. Voir [Rôles par défaut sur les serveurs mis à jour](https://stalw.art/docs/auth/authorization/permissions/#default-roles-on-upgraded-servers)

**Avant une mise à jour depuis une version antérieure à 1.3.1**

- Réécrivez les expressions régulières des filtres Sieve des utilisateurs qui emploient des assertions avant ou arrière, des références arrière ou des groupes atomiques. Ces motifs risquent de ne plus trouver de correspondance après la mise à jour

**Après la mise à jour**

- Si vous utilisez des hooks MTA ou des milters, vérifiez ceux qui répondent par une déconnexion ou un arrêt : ils ferment désormais la session à chaque étape
- Si une règle compare l’adresse IP locale à \`::\` ou \`0.0.0.0\`, remplacez-la par l’adresse à laquelle les clients se connectent
- Les alertes sur les échecs de connexion peuvent nécessiter un seuil plus bas, car les requêtes sans identifiants ne sont plus comptées
- Si vous avez partagé un calendrier depuis Outlook avec le droit de tout modifier sans rien supprimer, remettez la suppression sur « aucun » ; l’autre utilisateur pouvait supprimer des événements entiers
- Les fuseaux horaires, noms d’organisation et numéros de téléphone perdus lors de la modification d’un contact par une application JMAP doivent être saisis de nouveau

**Après une mise à jour depuis une version antérieure à 1.3.2**

- Dans la console web, lancez une tâche de maintenance du filtre anti-spam qui met à jour les règles, afin que les liens réécrits par des services comme Microsoft Defender Safe Links soient vérifiés contre l’hameçonnage selon leur destination d’origine
- Le nouvel Outlook pour Mac affiche vides l’objet et l’aperçu des messages qu’il avait déjà en cache jusqu’à la reconstruction de son cache

**Après une mise à jour depuis une version antérieure à 1.3.0**

- Si vous utilisiez une URL de réponse personnalisée, réglez l’**URL publique** dans [Pages publiques](https://stalw.art/docs/collaboration/public-pages/) sur son adresse HTTPS de base sans le chemin de réponse. Elle sert aussi d’adresse de base par défaut pour les liens de réservation et de sondage
- Si un annuaire OpenID Connect était marqué comme fournisseur de confiance, ajoutez le nom d'hôte ou l'adresse de son émetteur au réglage système Tenant Trusted Destinations

**Après une mise à jour depuis une version antérieure à 1.2.2**

- Si le relais sortant utilisait un nom d'utilisateur et un mot de passe et que sa route n'a plus d'authentification configurée, saisissez de nouveau ces identifiants dans le réglage d'authentification de la route

**Nouveautés**

- Liens de calendrier : les utilisateurs peuvent publier un calendrier Internet en lecture seule à une adresse secrète, sous **Scheduling › Calendar Links** dans le gestionnaire de compte
- Web Key Directory OpenPGP, désactivé par défaut, pour que d’autres trouvent les clés publiques de vos utilisateurs
- Outlook pour Windows obtient un dossier d’archives, utilisé par son bouton Archiver

**Sécurité**

- Le courrier sortant vers des serveurs vérifiés par DANE ne peut plus être intercepté par un serveur présentant un certificat copié
- Le courrier n’est plus envoyé en clair lorsque le domaine du destinataire exige TLS
- Les listes d’invités masquées, les droits sur les calendriers partagés et les verrous de fichiers sont appliqués plus strictement

**Corrections**

- La modification d’un contact ne perd ni ne mélange plus ses informations
- Les réponses des invités aux réunions ne sont plus perdues et les événements d’une journée entière ne se décalent plus
- Les redirections Sieve des réponses d’absence, des avis de non-remise et des messages de formulaires de contact fonctionnent de nouveau
- Le déplacement et la copie de dossiers, calendriers et carnets d’adresses via WebDAV ne perdent plus de contenu
- La connexion POP3 d’Outlook ne risque plus de faire bloquer votre adresse IP

[Notes de version complètes](https://github.com/stalwartlabs/stalwart/releases/tag/v1.4.0)`,
  },
  migrations: {
    up: async ({ effects }) => updateRolePermissions(effects),
    down: IMPOSSIBLE,
  },
})
