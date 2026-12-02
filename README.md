# Pivní účet

Mobilní webová aplikace: piva, jídlo, členové stolu a součet v Kč. Bez účtu, serveru a závislostí.

## GitHub Pages

1. Vytvoř nový repozitář (na GitHub Free veřejný, třeba `pivni-ucet`).
2. Nahraj **soubory z tohoto archivu do kořene** repozitáře, ne celý vnořený adresář. `index.html`, `manifest.webmanifest`, `sw.js` a ikony musí být vedle sebe.
3. Na GitHubu otevři **Settings → Pages → Build and deployment → Deploy from a branch**. Zvol **main → / (root) → Save**.
4. Adresu uvidíš v Settings → Pages, obvykle `https://<uživatelské-jméno>.github.io/pivni-ucet/`. Na iPhonu otevři HTTPS odkaz v Safari, klepni na **Sdílet → Přidat na plochu**, zapni **Otevřít jako webovou aplikaci** a potvrď **Přidat**.

Mini náhled na PC funguje otevřením `index.html` v prohlížeči. Instalace a offline režim potřebují webový server přes HTTPS (pro vývoj funguje také localhost). Na každém zařízení se rozepsaný účet a zvolený režim ukládají do jeho prohlížeče/webové aplikace. Vzdálená synchronizace ani zálohování nejsou součástí; tlačítkem **Sdílet účet** uložíš kopii jako text. Nikdy nezveřejňuj osobní data ani tajné klíče v repozitáři.

## Předvolby

Zaokrouhlené odhady z několika veřejných pražských lístků, nikoli statistický průměr města. Plzeň 0,5 l (Šeberák, U Houmra, Tankovna Karlín) 69 Kč; Radegast 12° 0,5 l (U Pejšů 48 Kč, Club Troja 52 Kč) 50 Kč. Jídla: řízek s přílohou orientačně 230 Kč, smažák s přílohou 230 Kč, tatarák 270 Kč. Rozdíly v gramáži a přílohách znamenají, že konkrétní cena může být výrazně jiná. Odkazy na zdroje jsou i pod účtem.

Výpočty probíhají v celých haléřích. Ke změně kešovaných souborů zvyš číslo verze v `sw.js`.
