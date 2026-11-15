# St. Jacobus de Meerderekerk (Hunsel)

Rooms-katholieke kerk aan de Jacobusstraat in Hunsel (gemeente Leudal), rijksmonument 22870. Het schip en het smallere koor zijn een sobere bakstenen zaalkerk uit 1839. In 1925-1926 breidde J.Th.J. Cuypers het koor uit met zijkapellen. De toren werd in 1944 opgeblazen en in 1951-1955 door Joseph Franssen opnieuw opgetrokken in mergel, nu in de noordwesthoek van de kerk.

## Bestanden

- `st-jacobus-de-meerderekerk-hunsel.glb`: één node `building:kerk`, in meters met Y omhoog.
- `st-jacobus-de-meerderekerk-hunsel.json`: catalogusitem.
- `st-jacobus-de-meerderekerk-hunsel-1-100.stl` en `st-jacobus-de-meerderekerk-hunsel-1-1000.stl`: losse printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-st-jacobus-de-meerderekerk-hunsel.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in het schip op RD 184668 / 355493. De X-as loopt langs de kerkas op -17 graden van oost, dus naar het koor in het oostzuidoosten. De nokken in het AHN en de 3D BAG en de BAG-langsgevels liggen over 18 m recht op deze as. Model-z 0 ligt op NAP +28,65, het maaiveld rondom de kerk (AHN-DTM 28,6 tot 28,8). `groundSamplePoints` heeft veertien punten rondom en `groundOffsetMetres` staat op -0,3.

## Onderdelen

- **Schip:** zadeldak van 45,6 graden met de nok op NAP +44,43 en goten op +37,8, met een topgevel in het oosten boven het lagere koordak. Op elk dakvlak staan twee dakkapellen met een zadeldakje.
- **Gangen:** platte aanbouwen langs beide langsgevels tot NAP +31,4, met rechte vensters.
- **Westtravee:** lager zadeldak (nok +41,72, goot +35,0) met een topgevel naar het westen. Het middendeel rond de ingang springt iets voor.
- **Toren:**
  - een vierkante schacht van 6,3 m tot NAP +54,3, met per zijde twee rondboogvormige galmgaten;
  - een lage tentvormige voet tot +55,6;
  - een achtzijdige spits tot +68,0;
  - de deur in de noordgevel.
- **Koor:** zadeldak met de nok op NAP +42,18 en goten op +37,75, afgewolfd naar het oosten.
- **Dwarsschip:** twee armen onder een schilddak met de nok dwars op de as op +37,04 en goten op +33,1, lager dan het koor. In beide kopgevels staan drie rondboogvensters.
- **Oostpartij:**
  - een middenbouw met een laag schilddak (nok +36,9);
  - een uitbouw met een puntkap over de rondboognis van het kruisbeeld;
  - twee zijvleugels met een dwars zadeldak (nok +34,7) en een topgevel naar buiten, met rechte vensters in de oostgevels;
  - twee platte aanbouwen (+31,6), waarvan de noordelijke de zijdeur heeft;
  - een hoge schoorsteen tegen de noordoosthoek van het koor tot +42,0.
- **Gevelreliëf:** de vensters zijn blinde nissen van 0,35 m, met een plafond dat onder 45 graden de muur in loopt:
  - vier hoge rondboogvensters per zijde in de bovenwand van het schip;
  - twee rondboogvensters in de zuidgevel van het westtravee;
  - de ingang en een hoog venster in de westgevel.

## Geschat en weggelaten

- **Geschat:**
  - de spitstop: het AHN haalt op 0,5 m 67,0; de dunne punt is op +68,0 gezet;
  - de hoogte van de tentvoet, uit foto's;
  - de hoogte van de schoorsteen, uit het AHN op 0,5 m en foto's;
  - het venster in de westgevel, waarvan geen goede foto is;
  - de maten en hoogtes van alle vensters, uit foto's.
- **Weggelaten:**
  - de haan en het kruis op de spits, de kruizen op de daken, de wijzerplaten, de kleine vensters in de toren en de rondboogfries onder de torenkroonlijst: allemaal kleiner dan 0,9 m of plat;
  - de goten en dakranden, die maar enkele centimeters overstekken.

## Controle

- Eén gesloten solid met genus 0.
- Printbaar op 1:1000 zonder steun: de volumetoename door `supportedSolid` bij 45 graden blijft onder 3 %.
- In de 1:1000-export vervangt het model BAG-pand 1640100000051547.

## Bronnen

- [Rijksmonumentenregister 22870](https://monumentenregister.cultureelerfgoed.nl/monumenten/22870)
- [Reliwiki: Hunsel, Jacobusstraat 14 - Jacobus de Meerdere](https://reliwiki.nl/index.php/Hunsel,_Jacobusstraat_14_-_Jacobus_de_Meerdere), met foto's van alle kanten uit 2016
- [Wikimedia Commons: Sint Jacobuskerk (Hunsel)](https://commons.wikimedia.org/wiki/Category:Sint_Jacobuskerk_(Hunsel)), waaronder RCE-foto's
- [OpenStreetMap way 54205317](https://www.openstreetmap.org/way/54205317)
- PDOK BAG-WFS, [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000051547), AHN-WCS (dsm_05m, dtm_05m) en de PDOK-luchtfoto
- [Controle op de kaart](http://localhost:3000/kaart/51.18808/5.81158/200/1x1/0)
