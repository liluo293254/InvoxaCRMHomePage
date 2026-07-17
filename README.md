# Invoxa CRM

A fully offline, lightweight CRM for small businesses and freelancers.  
**Your customer data stays on your devices.**

Website: https://www.invoxatool.com/  
Support: support@invoxatool.com

**Primary domain:** `www.invoxatool.com` (GitHub Pages). Point DNS `www` CNAME to `liluo293254.github.io`. Optionally redirect the apex `invoxatool.com` → `https://www.invoxatool.com`.

**Repository:** use the `main` branch only (GitHub Pages source = `main` / root). Do not create extra branches.

**Languages:** [English](#english-default) · [简体中文](#简体中文) · [繁體中文](#繁體中文) · [Español](#español) · [Deutsch](#deutsch) · [Français](#français)

---

## English (default)

### Features

- **Truly offline** — day-to-day CRM work does not need the internet; no forced cloud sync.
- **Privacy first** — data stays on your machine (or the LAN host); AES-256 encrypted vault.
- **One-time purchase** — no subscription; seat-based license for the major version you buy.
- **Two modes** — standalone on one PC, or Host/Client sharing on your LAN (no public server).
- **Practical tools** — customers, interaction timeline, local reminders, attachments, CSV import/export.
- **Cross-platform** — Windows / macOS / Linux.
- **UI languages** — English, Simplified Chinese, Traditional Chinese, Spanish, German, French.

| Edition | Seats | LAN sharing | Price |
|---------|-------|-------------|-------|
| Standalone | 1 | No | $49 |
| Team | 5 | Yes | $149 |
| Large Team | 25 | Yes | $299 |
| Enterprise | Custom | Yes | Contact us |

Trial (unlicensed): up to **10 customers** (CSV import counts).

### How to use

**Install & first launch**

1. Download the installer for your OS from the [download page](https://www.invoxatool.com/download.html).
2. Install and open Invoxa CRM.
3. Set a **vault passphrase** on first run (encryption is required — store it in a password manager).
4. Unlock, then create customers and log follow-ups.

**Everyday use**

1. **Customers** — name, phone, email, company, address, tags, notes; search and filter.
2. **Follow-ups** — add notes on the timeline; set local reminders when needed.
3. **Attachments** — link contracts, quotes, or images to a customer (protected with the vault when encryption is on).
4. **Import / export** — CSV template, import, and export in Settings (export asks for the passphrase when the vault is on).
5. **Lock** — lock the vault when you step away; unlock with your passphrase to continue.

**Intranet mode (Team and above)**

1. Enable **Host** on one PC and note the LAN address and port.
2. Enter the host token in **Client** settings on other PCs.
3. Optionally allow only certain peers with an IP / CIDR whitelist.
4. Share one customer database on the LAN — **no internet or cloud server required**.

Standalone does not include LAN sharing.

**Activate a license**

1. After purchase you receive a signed `.lic` file.
2. Import and activate it in **Settings**.
3. Before moving to a new PC, free the seat on the old device, then activate on the new one.

**Backup tips**

- Export CSV regularly.
- Back up encrypted vault files while the vault is locked.
- Keep the passphrase and license file separate from backup media.
- Test a restore on a spare machine before you rely on it.

### FAQ

**Do I need the internet?**  
No for CRM and LAN sharing. You only need the network to download the app or complete a purchase.

**Where is my data? Is it uploaded to the cloud?**  
On your PC (or the Host in intranet mode). Core CRM does not require uploading contacts to an Invoxa cloud.

**I forgot the vault passphrase.**  
Encrypted data cannot be recovered without it. Always keep the passphrase in a password manager.

**What are the trial limits?**  
Up to 10 customers without a license; CSV import counts toward that limit.

**Can I move the license to another computer?**  
Yes within seat rules: deactivate the old seat, then activate with the same `.lic` on the new machine.

**Which languages are supported?**  
English, Simplified Chinese, Traditional Chinese, Spanish, German, French.

**Refunds?**  
An optional 7-day window may apply for first-time digital license purchases (payment provider and local law). Email support@invoxatool.com with your order ID.

**Need help?**  
Email support@invoxatool.com with your OS, app version, and steps to reproduce. Do not attach unencrypted customer databases.

More: [Features](https://www.invoxatool.com/features.html) · [Security](https://www.invoxatool.com/security.html) · [Docs](https://www.invoxatool.com/docs.html) · [Support](https://www.invoxatool.com/support.html)

---

## 简体中文

官网：https://www.invoxatool.com/  
支持邮箱：support@invoxatool.com  

**主域名：** `www.invoxatool.com`。DNS 将 `www` CNAME 到 `liluo293254.github.io`；建议将裸域 `invoxatool.com` 跳转到 www。

**仓库分支：** 仅使用 `main`（GitHub Pages 发布源 = `main` / 根目录），勿另建分支。

### 软件特色

- **真正离线**：日常客户管理不依赖互联网；无强制云同步。
- **隐私优先**：数据保存在本机（内网模式下保存在主机）；AES-256 加密保管库。
- **一次买断**：无订阅；按席位购买授权。
- **双模式**：单机使用，或局域网主机/客户端共享（无需公网服务器）。
- **实用功能**：客户档案、跟进时间线、本地提醒、附件、CSV 导入导出。
- **跨平台**：Windows / macOS / Linux。
- **界面语言**：英语、简体中文、繁体中文、西班牙语、德语、法语。

| 版本 | 席位 | 内网共享 | 价格 |
|------|------|----------|------|
| 单机版 Standalone | 1 | 否 | $49 |
| 团队版 Team | 5 | 是 | $149 |
| 大团队版 Large Team | 25 | 是 | $299 |
| 企业定制 Enterprise | 定制 | 是 | 洽谈 |

未授权试用最多 **10 个客户**（含 CSV 导入）。

### 软件使用方式

**安装与首次启动**

1. 从官网 [下载页](https://www.invoxatool.com/download.html) 获取安装包。
2. 安装并启动。
3. 首次设置**保管库口令**（强制加密，请用密码管理器保存）。
4. 解锁后即可创建客户与跟进记录。

**日常操作**

1. **客户**：姓名、电话、邮箱、公司、地址、标签、备注；支持搜索筛选。
2. **跟进**：时间线记录；可设置本地提醒。
3. **附件**：合同、报价、图片等关联客户。
4. **导入/导出**：设置中提供 CSV 模板、导入与导出（加密开启时导出需确认口令）。
5. **锁定**：离开时锁定保管库，回来后口令解锁。

**内网模式（团队版及以上）**

1. 一台电脑开启 **Host**，记下局域网地址与端口。
2. 其他电脑在 **Client** 中填入令牌。
3. 可选 IP / CIDR 白名单。
4. 局域网共享同一客户库，无需公网。

**激活授权**

1. 购买后获得 `.lic` 文件。
2. 在**设置**中导入并激活。
3. 换机前先释放旧设备席位，再在新设备激活。

**备份建议**

- 定期导出 CSV。
- 在保管库锁定时备份加密数据文件。
- 口令与授权文件与备份介质分开存放。
- 正式使用前做一次恢复演练。

### 常用问题解答

**必须联网吗？**  
不必。仅下载安装包或购买时需要网络。

**数据会上传云端吗？**  
不会作为核心功能要求。数据在本机或内网主机。

**忘记口令怎么办？**  
无法恢复加密数据，请用密码管理器保存口令。

**试用限制？**  
最多 10 个客户，CSV 导入计入上限。

**授权能换电脑吗？**  
可以：先停用旧席位，再用同一 `.lic` 在新电脑激活。

**支持哪些语言？**  
英语、简体中文、繁体中文、西班牙语、德语、法语。

**退款？**  
首次数字授权可提供可选 7 天退款窗口（视支付渠道与法规）。将订单号发至 support@invoxatool.com。

**如何求助？**  
邮件 support@invoxatool.com，注明系统、版本与复现步骤；勿附未加密客户库。

更多：[功能](https://www.invoxatool.com/features.html) · [安全](https://www.invoxatool.com/security.html) · [文档](https://www.invoxatool.com/docs.html) · [支持](https://www.invoxatool.com/support.html)

---

## 繁體中文

### 軟體特色

- **真正離線**：日常客戶管理不依賴網際網路；無強制雲端同步。
- **隱私優先**：資料保存在本機（內網模式下保存在主機）；AES-256 加密保管庫。
- **一次買斷**：無訂閱；依席位購買授權。
- **雙模式**：單機使用，或區網主機／用戶端共享（無需公網伺服器）。
- **實用功能**：客戶檔案、跟進時間軸、本機提醒、附件、CSV 匯入匯出。
- **跨平台**：Windows / macOS / Linux。
- **介面語言**：英語、簡體中文、繁體中文、西班牙語、德語、法語。

| 版本 | 席位 | 內網共享 | 價格 |
|------|------|----------|------|
| 單機版 Standalone | 1 | 否 | $49 |
| 團隊版 Team | 5 | 是 | $149 |
| 大團隊版 Large Team | 25 | 是 | $299 |
| 企業定制 Enterprise | 定制 | 是 | 洽談 |

未授權試用最多 **10 位客戶**（含 CSV 匯入）。

### 軟體使用方式

**安裝與首次啟動**

1. 從官網 [下載頁](https://www.invoxatool.com/download.html) 取得安裝檔。
2. 安裝並啟動。
3. 首次設定**保管庫密碼**（強制加密，請用密碼管理工具保存）。
4. 解鎖後即可建立客戶與跟進紀錄。

**日常操作**

1. **客戶**：姓名、電話、電子郵件、公司、地址、標籤、備註；可搜尋與篩選。
2. **跟進**：時間軸紀錄；可設定本機提醒。
3. **附件**：合約、報價、圖片等關聯客戶。
4. **匯入／匯出**：設定中提供 CSV 範本、匯入與匯出（加密開啟時匯出需確認密碼）。
5. **鎖定**：離開時鎖定保管庫，返回後以密碼解鎖。

**內網模式（團隊版及以上）**

1. 一台電腦開啟 **Host**，記下區網位址與連接埠。
2. 其他電腦在 **Client** 填入權杖。
3. 可選 IP／CIDR 白名單。
4. 區網共享同一客戶庫，無需公網。

**啟用授權**

1. 購買後取得 `.lic` 檔。
2. 在**設定**中匯入並啟用。
3. 換機前先釋放舊裝置席位，再於新裝置啟用。

**備份建議**

- 定期匯出 CSV。
- 在保管庫鎖定時備份加密資料檔。
- 密碼與授權檔與備份媒體分開存放。
- 正式使用前先做還原演練。

### 常見問題解答

**一定要連網嗎？**  
不必。僅下載安裝檔或購買時需要網路。

**資料會上傳雲端嗎？**  
核心功能不要求上傳。資料在本機或內網主機。

**忘記密碼怎麼辦？**  
無法還原加密資料，請用密碼管理工具保存。

**試用限制？**  
最多 10 位客戶，CSV 匯入計入上限。

**授權能換電腦嗎？**  
可以：先停用舊席位，再用同一 `.lic` 在新電腦啟用。

**支援哪些語言？**  
英語、簡體中文、繁體中文、西班牙語、德語、法語。

**退款？**  
首次數位授權可提供可選 7 天退款窗口（視支付管道與法規）。將訂單編號寄至 support@invoxatool.com。

**如何求助？**  
寄信至 support@invoxatool.com，注明系統、版本與重現步驟；請勿附加未加密客戶庫。

更多：[功能](https://www.invoxatool.com/features.html) · [安全](https://www.invoxatool.com/security.html) · [文件](https://www.invoxatool.com/docs.html) · [支援](https://www.invoxatool.com/support.html)

---

## Español

### Características

- **Realmente offline** — el CRM diario no necesita Internet; sin sincronización forzada en la nube.
- **Privacidad primero** — los datos permanecen en tu equipo (o en el host de LAN); bóveda AES-256.
- **Compra única** — sin suscripción; licencia por puestos.
- **Dos modos** — un solo PC, o Host/Cliente en la LAN (sin servidor público).
- **Herramientas prácticas** — clientes, línea de tiempo, recordatorios locales, adjuntos, CSV.
- **Multiplataforma** — Windows / macOS / Linux.
- **Idiomas de la interfaz** — inglés, chino simplificado, chino tradicional, español, alemán, francés.

| Edición | Puestos | Compartir en LAN | Precio |
|---------|---------|------------------|--------|
| Standalone | 1 | No | $49 |
| Team | 5 | Sí | $149 |
| Large Team | 25 | Sí | $299 |
| Enterprise | Personalizado | Sí | Contactar |

Prueba sin licencia: hasta **10 clientes** (la importación CSV cuenta).

### Cómo usar

**Instalación y primer inicio**

1. Descarga el instalador desde la [página de descarga](https://www.invoxatool.com/download.html).
2. Instala y abre Invoxa CRM.
3. Define una **contraseña de bóveda** (cifrado obligatorio — guárdala en un gestor de contraseñas).
4. Desbloquea y comienza a crear clientes.

**Uso diario**

1. **Clientes** — datos de contacto, etiquetas y notas; búsqueda y filtros.
2. **Seguimientos** — notas en la línea de tiempo; recordatorios locales.
3. **Adjuntos** — contratos, presupuestos e imágenes.
4. **Importar / exportar** — plantilla CSV en Ajustes (la exportación pide la contraseña si la bóveda está activa).
5. **Bloqueo** — bloquea al ausentarte; desbloquea con la contraseña.

**Modo intranet (Team o superior)**

1. Activa **Host** en un PC y anota la dirección y el puerto LAN.
2. Introduce el token en **Client** en los demás PCs.
3. Opcional: lista blanca IP / CIDR.
4. Comparte la base en la LAN — **sin Internet ni nube**.

**Activar licencia**

1. Recibes un archivo `.lic` firmado.
2. Impórtalo en **Ajustes**.
3. Antes de cambiar de PC, libera el puesto antiguo y activa en el nuevo.

**Copias de seguridad**

- Exporta CSV con regularidad.
- Copia los archivos cifrados con la bóveda bloqueada.
- Guarda la contraseña y la licencia aparte del respaldo.
- Prueba una restauración antes de depender de ella.

### Preguntas frecuentes

**¿Necesito Internet?**  
No para el CRM ni el uso en LAN. Solo para descargar o comprar.

**¿Se suben los datos a la nube?**  
No como requisito del producto. Los datos están en tu PC o en el Host.

**Olvidé la contraseña de la bóveda.**  
Sin ella no se pueden recuperar los datos cifrados.

**Límites de la prueba**  
Hasta 10 clientes; la importación CSV cuenta.

**¿Puedo mover la licencia?**  
Sí: desactiva el puesto anterior y activa el mismo `.lic` en el nuevo equipo.

**¿Qué idiomas hay?**  
Inglés, chino simplificado, chino tradicional, español, alemán, francés.

**¿Reembolsos?**  
Ventana opcional de 7 días en la primera compra digital (según el proveedor y la ley). Escribe a support@invoxatool.com con el ID del pedido.

**Ayuda**  
support@invoxatool.com — indica SO, versión y pasos. No envíes bases de clientes sin cifrar.

Más: [Features](https://www.invoxatool.com/features.html) · [Security](https://www.invoxatool.com/security.html) · [Docs](https://www.invoxatool.com/docs.html) · [Support](https://www.invoxatool.com/support.html)

---

## Deutsch

### Funktionen

- **Wirklich offline** — der Alltag im CRM braucht kein Internet; kein erzwungenes Cloud-Sync.
- **Privacy First** — Daten bleiben auf dem Gerät (oder dem LAN-Host); AES-256-Tresor.
- **Einmalkauf** — kein Abo; lizenzierte Plätze.
- **Zwei Modi** — Einzelplatz oder Host/Client im LAN (kein öffentlicher Server).
- **Praxisnah** — Kunden, Timeline, lokale Erinnerungen, Anhänge, CSV.
- **Plattformübergreifend** — Windows / macOS / Linux.
- **Oberflächensprachen** — Englisch, Vereinfachtes Chinesisch, Traditionelles Chinesisch, Spanisch, Deutsch, Französisch.

| Edition | Plätze | LAN-Freigabe | Preis |
|---------|--------|--------------|-------|
| Standalone | 1 | Nein | $49 |
| Team | 5 | Ja | $149 |
| Large Team | 25 | Ja | $299 |
| Enterprise | Individuell | Ja | Anfrage |

Test ohne Lizenz: bis **10 Kunden** (CSV-Import zählt).

### Nutzung

**Installation & erster Start**

1. Installer von der [Download-Seite](https://www.invoxatool.com/download.html) holen.
2. Installieren und starten.
3. **Tresor-Passphrase** festlegen (Verschlüsselung ist Pflicht — Passwortmanager nutzen).
4. Entsperren und Kunden anlegen.

**Alltag**

1. **Kunden** — Kontaktdaten, Tags, Notizen; Suche und Filter.
2. **Follow-ups** — Timeline; lokale Erinnerungen.
3. **Anhänge** — Verträge, Angebote, Bilder.
4. **Import / Export** — CSV in den Einstellungen (Export verlangt die Passphrase bei aktivem Tresor).
5. **Sperren** — Tresor sperren, wenn Sie weggehen; mit Passphrase wieder entsperren.

**Intranet-Modus (Team und höher)**

1. Auf einem PC **Host** aktivieren; LAN-Adresse und Port notieren.
2. Token unter **Client** auf anderen PCs eintragen.
3. Optional: IP-/CIDR-Whitelist.
4. Eine Kundendatenbank im LAN teilen — **ohne Internet/Cloud**.

**Lizenz aktivieren**

1. Signierte `.lic`-Datei nach dem Kauf erhalten.
2. Unter **Einstellungen** importieren und aktivieren.
3. Vor Gerätewechsel alten Platz freigeben, dann neu aktivieren.

**Backup**

- Regelmäßig CSV exportieren.
- Verschlüsselte Dateien bei gesperrtem Tresor sichern.
- Passphrase und Lizenz getrennt vom Backup aufbewahren.
- Wiederherstellung vorher testen.

### FAQ

**Brauche ich Internet?**  
Nein für CRM und LAN. Nur zum Download oder Kauf.

**Werden Daten in die Cloud geladen?**  
Nicht als Kernfunktion. Daten liegen lokal oder auf dem Host.

**Passphrase vergessen?**  
Verschlüsselte Daten sind ohne sie nicht wiederherstellbar.

**Testlimits?**  
Max. 10 Kunden; CSV zählt mit.

**Lizenz umziehen?**  
Ja: alten Platz deaktivieren, dieselbe `.lic` auf dem neuen Gerät aktivieren.

**Welche Sprachen?**  
Englisch, Vereinfachtes/Traditionelles Chinesisch, Spanisch, Deutsch, Französisch.

**Rückerstattung?**  
Optional 7 Tage bei Erstkauf digitaler Lizenzen (Zahlungsanbieter/Recht). Order-ID an support@invoxatool.com.

**Hilfe**  
support@invoxatool.com — OS, Version, Schritte angeben; keine unverschlüsselten Kundendatenbanken senden.

Mehr: [Features](https://www.invoxatool.com/features.html) · [Security](https://www.invoxatool.com/security.html) · [Docs](https://www.invoxatool.com/docs.html) · [Support](https://www.invoxatool.com/support.html)

---

## Français

### Fonctionnalités

- **Vraiment hors ligne** — le CRM quotidien n’a pas besoin d’Internet ; pas de sync cloud forcée.
- **Confidentialité d’abord** — données sur votre machine (ou l’hôte LAN) ; coffre AES-256.
- **Achat unique** — pas d’abonnement ; licences par sièges.
- **Deux modes** — poste unique, ou Host/Client sur le LAN (pas de serveur public).
- **Outils pratiques** — clients, chronologie, rappels locaux, pièces jointes, CSV.
- **Multiplateforme** — Windows / macOS / Linux.
- **Langues de l’interface** — anglais, chinois simplifié, chinois traditionnel, espagnol, allemand, français.

| Édition | Sièges | Partage LAN | Prix |
|---------|--------|-------------|------|
| Standalone | 1 | Non | $49 |
| Team | 5 | Oui | $149 |
| Large Team | 25 | Oui | $299 |
| Enterprise | Sur mesure | Oui | Nous contacter |

Essai sans licence : jusqu’à **10 clients** (l’import CSV compte).

### Mode d’emploi

**Installation et premier lancement**

1. Téléchargez l’installateur depuis la [page de téléchargement](https://www.invoxatool.com/download.html).
2. Installez et ouvrez Invoxa CRM.
3. Définissez une **phrase secrète du coffre** (chiffrement obligatoire — utilisez un gestionnaire de mots de passe).
4. Déverrouillez, puis créez vos clients.

**Usage quotidien**

1. **Clients** — coordonnées, tags, notes ; recherche et filtres.
2. **Suivis** — chronologie ; rappels locaux.
3. **Pièces jointes** — contrats, devis, images.
4. **Import / export** — modèle CSV dans Réglages (l’export demande la phrase secrète si le coffre est actif).
5. **Verrouillage** — verrouillez en quittant ; déverrouillez avec la phrase secrète.

**Mode intranet (Team et plus)**

1. Activez **Host** sur un PC ; notez l’adresse et le port LAN.
2. Saisissez le jeton dans **Client** sur les autres PC.
3. Optionnel : liste blanche IP / CIDR.
4. Partagez la base sur le LAN — **sans Internet ni cloud**.

**Activer la licence**

1. Vous recevez un fichier `.lic` signé.
2. Importez-le dans **Réglages**.
3. Avant de changer de PC, libérez l’ancien siège, puis activez sur le nouveau.

**Sauvegardes**

- Exportez régulièrement en CSV.
- Sauvegardez les fichiers chiffrés coffre verrouillé.
- Conservez phrase secrète et licence séparément du média de backup.
- Testez une restauration avant de vous y fier.

### FAQ

**Faut-il Internet ?**  
Non pour le CRM et le LAN. Seulement pour télécharger ou acheter.

**Les données vont-elles dans le cloud ?**  
Pas comme exigence du produit. Elles restent en local ou sur l’hôte.

**Phrase secrète oubliée ?**  
Les données chiffrées sont irrécupérables sans elle.

**Limites de l’essai ?**  
10 clients max. ; l’import CSV compte.

**Transférer la licence ?**  
Oui : désactivez l’ancien siège, activez le même `.lic` sur le nouveau PC.

**Quelles langues ?**  
Anglais, chinois simplifié, chinois traditionnel, espagnol, allemand, français.

**Remboursements ?**  
Fenêtre optionnelle de 7 jours pour un premier achat numérique (selon le prestataire et la loi). Écrivez à support@invoxatool.com avec l’ID de commande.

**Aide**  
support@invoxatool.com — précisez l’OS, la version et les étapes ; n’envoyez pas de bases clients non chiffrées.

Plus : [Features](https://www.invoxatool.com/features.html) · [Security](https://www.invoxatool.com/security.html) · [Docs](https://www.invoxatool.com/docs.html) · [Support](https://www.invoxatool.com/support.html)
