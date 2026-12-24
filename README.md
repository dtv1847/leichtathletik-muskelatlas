# Leichtathletik Muskelatlas

Interaktiver 3D-Atlas: Welche Muskeln arbeiten in welcher Phase einer Leichtathletik-Bewegung, und welche Gegenspieler halten dagegen?

![Flop mit Haut, Speerwurf mit durchscheinender Haut, Sprint ohne Haut](bilder/vorschau.jpg)

**Atlas öffnen:** https://dtv1847.github.io/leichtathletik-muskelatlas/

*An interactive 3D muscle atlas for track and field, in German. It runs entirely in the browser. Noncommercial use only.*

## Was der Atlas kann

- **Bewegung in Phasen:** 14 Disziplinen, 46 Techniken und 273 Phasen, abspielbar in Echtzeit wie im Wettkampf oder verlangsamt bis auf 5 Prozent, mit Zeitleiste, Sekundenanzeige und Einzelschritten
- **Muskeln und Gegenspieler:** Hauptmuskeln orange, Gegenspieler gelb, mit Arbeitsweise und Hinweis
- **Trainings- und Einsteigerformen:** Standstoß, Standwürfe, Kugelschocken vorwärts und rückwärts, Schersprung, Hochstart
- **Staffel mit zwei Läufern:** Schub-, Druck- und Schwungtechnik sowie Sichtwechsel, beide Läufer mit eigenen Muskeln
- **Gelenke aus der Nähe:** Fuß, Knie, Hüfte, Rumpf, Schulter, Ellenbogen und Hand mit Bändern, Menisken und Knorpel, dazu laufende Winkel, üblicher Bereich und Winkelkurve
- **Bodenkontaktzeit einstellen:** Im fliegenden Sprint von 86 ms (Usain Bolt) bis zum Zehnfachen, mit Tempo, Schrittlänge, Schrittfrequenz, Kraft und Einsinken der Hüfte
- **Drei Ansichten:** ohne Haut, durchscheinend, mit Haut und Sportkleidung
- **Technische Anleitung:** Technikpunkte, typischer Fehler und dessen Folge zu jeder Phase, dazu Gelenkwinkel im Modell
- **Muskelbalance:** Seitenvergleich und Ausgleichsübungen für die Gegenspieler
- **Links- und Rechtshänder:** jede Technik lässt sich spiegeln

| Bereich | Disziplin | Techniken |
|---|---|---|
| Lauf | Sprint | Blockstart, Dreipunktstart, Hochstart, Fliegend, Kurve |
| Lauf | Staffellauf | Schubtechnik, Drucktechnik, Schwungtechnik, Sichtwechsel 4 × 400 m |
| Lauf | Hürden | 100 m Frauen, 110 m Männer, 400 m Frauen, 400 m Männer, Start bis Hürde 1 |
| Lauf | Mittel- und Langstrecke | Mittelfuß, Vorfuß, Rückfuß |
| Lauf | Hindernislauf | Wassergraben, Hindernis |
| Lauf | Gehen | Gehtechnik |
| Sprung | Weitsprung | Schrittsprung, Hangsprung, Laufsprung |
| Sprung | Dreisprung | Einarmschwung, Doppelarmschwung |
| Sprung | Hochsprung | Flop, Flop mit Anlauf, Straddle, Schersprung |
| Sprung | Stabhochsprung | Stabhochsprung |
| Wurf und Stoß | Kugelstoßen | Angleiten, Drehstoß, Standstoß, Nachstellschritt, Schocken vorwärts, Schocken rückwärts |
| Wurf und Stoß | Diskuswurf | Mit Umsprung, Stützabwurf, Standwurf |
| Wurf und Stoß | Speerwurf | 3er-, 5er- und 7er-Rhythmus, finnische Rückführung, Standwurf |
| Wurf und Stoß | Hammerwurf | 3 Drehungen, 4 Drehungen |

## Wichtiger Hinweis

Der Atlas ist ein Lernprojekt und ersetzt weder Training mit Fachpersonal noch medizinischen Rat.

- Eine Trainerin, ein Trainer oder eine medizinische Fachperson hat die Inhalte **noch nicht geprüft**.
- Die Haltungen sind von Hand gestellt oder berechnet und an einzelnen veröffentlichten Messwerten ausgerichtet. Sie sind keine Bewegungsmessung.
- Das Körpermodell zeigt einen erwachsenen Mann. Zwei Muskeln sowie alle Bänder, Menisken, Gelenklippen und Knorpelflächen sind nachgebildet, der innere schräge Bauchmuskel und die Gelenkkapseln fehlen.

Korrekturen von Fachleuten sind ausdrücklich willkommen.

## Im Internet veröffentlichen (GitHub Pages)

1. In der Organisation [dtv1847](https://github.com/dtv1847) ein neues, öffentliches Repository mit dem Namen `leichtathletik-muskelatlas` anlegen. Bei **Owner** die Organisation auswählen, nicht das eigene Konto. README und Lizenz dabei nicht von GitHub erzeugen lassen, sie liegen schon bei.
2. **Add file → Upload files** wählen und den gesamten Inhalt dieses Ordners hineinziehen, dann **Commit changes**. `index.html` muss auf der obersten Ebene liegen.
3. **Settings → Pages** öffnen, bei **Source** „Deploy from a branch“ wählen, dann `main` und `/ (root)` einstellen und speichern.
4. Nach kurzer Zeit ist der Atlas unter https://dtv1847.github.io/leichtathletik-muskelatlas/ erreichbar.

Es gibt keinen Build-Schritt.

## Auf dem eigenen Rechner starten

Ein Doppelklick auf `index.html` reicht nicht, weil Browser das Nachladen des 3D-Modells dann blockieren. Ein kleiner lokaler Server genügt:

```
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen. Eine Internetverbindung ist nicht nötig, außer für verlinkte Quellen und Videos.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Oberfläche |
| `modell.js` | 3D-Darstellung, Skelett und Bewegung |
| `koerper.json` | Körpermodell, etwa 7,6 MB |
| `disziplinen/kern.js` | Muskelgruppen, Ausgleichsübungen und Hilfen für alle Disziplinen |
| `disziplinen/anleitung.js` | Technikpunkte, Messwerte, Quellen und Videos |
| `disziplinen/gelenke.js` | Gelenke: Bewegungsrichtungen, übliche Bereiche, Beschreibungen und Hinweise |
| `disziplinen/*.js` | je eine Datei pro Disziplin mit Haltungen, Phasen und Muskeln |
| `lib/`, `schriften/` | three.js und Schriften, lokal eingebunden |
| `werkzeuge/pruefen.js` | prüft, ob alle Techniken vollständig sind |
| `werkzeuge/modell_bauen.py`, `werkzeuge/gelenke.py` | bauen `koerper.json` neu, nur bei Änderungen am Körper nötig |

### Texte ändern

- Phasen und Muskeln stehen in der jeweiligen Disziplin unter `ph`. Ein Muskeleintrag hat sechs Felder:
  `Aufgabe|Seite|Arbeitsweise|Hauptmuskeln|Gegenspieler|Hinweis`
  - Seite: `D` aktive Seite, `G` andere Seite, `B` beide
  - Arbeitsweise: `k` konzentrisch, `e` exzentrisch, `i` isometrisch
  - Kürzel der Muskeln: siehe `kern.js`
  - In der Staffel folgt eine zweite Liste für den übergebenden Läufer
- Technikpunkte stehen in `anleitung.js`: `Punkt;Punkt;Punkt|Fehler|Folge`

Nach Änderungen prüfen:

```
node werkzeuge/pruefen.js
```

## Datenschutz

Die Seite lädt beim Öffnen nichts von fremden Servern und setzt keine Cookies. Einstellungen und ausgewählte Übungen bleiben im Speicher des Browsers. Der Hoster, zum Beispiel GitHub, kann Zugriffe protokollieren.

## Lizenz

© 2026 [awulf1aw-cmyk](https://github.com/awulf1aw-cmyk)

**Code, Texte und Haltungsdaten:** [PolyForm Noncommercial 1.0.0](LICENSE). Kurz gefasst, maßgeblich ist der Lizenztext:

- **Erlaubt:** nutzen, ändern und weitergeben für nicht kommerzielle Zwecke, zum Beispiel privat, in Schulen, Hochschulen und gemeinnützigen Organisationen
- **Nicht erlaubt:** Verkauf und jede andere kommerzielle Nutzung. Dafür ist eine eigene Erlaubnis des Rechteinhabers nötig.
- **Bei Weitergabe:** den Lizenztext und die Zeile „Required Notice“ aus `LICENSE` mitgeben

**Fremde Bestandteile** behalten ihre eigenen Lizenzen. Für sie gilt die Einschränkung nicht:

- Körpermodell `koerper.json`: CC BY 4.0, „BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International“, bearbeitet
- three.js, Schriften und die Geometrie-Aufbereitung: siehe [ATTRIBUTION.md](ATTRIBUTION.md)

Wer das Projekt weitergibt, muss `LICENSE`, `ATTRIBUTION.md` und die Lizenztexte in `lib/` und `schriften/` mitgeben.

Wegen des Verkaufsverbots ist das Projekt quelloffen einsehbar, aber keine Open-Source-Software im engeren Sinn.

**Mitarbeit:** Wer Änderungen beiträgt, stellt sie unter dieselbe Lizenz.
