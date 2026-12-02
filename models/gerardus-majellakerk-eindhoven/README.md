# Gerardus Majellakerk (Eindhoven)

De Gerardus Majellakerk aan het Sint Gerardusplein in Stratum werd in 1925 ingewijd. De vierkante toren is in 1929–1930 toegevoegd. Het voormalige kerkgebouw is een gemeentelijk monument en sinds 2018 in gebruik als sportschool. Het model toont de huidige buitenkant.

## Bestanden en plaatsing

De GLB bevat één gesloten gebouwvolume in meters. De binaire STL is op 1:1000, in millimeters en met een vlakke bodem op z = 0. De JSON legt het model op RD (162108, 381288). De lokale X-as volgt de nok van het plein naar het koor, 7,25 graden rechtsom vanaf RD-oost.

Het model vervangt BAG-pand 0772100000265491, inclusief de toren, arcade, kapellen en sacristieën. Het aangrenzende complex met BAG-pand 0772100001016013 heeft een aparte contour en blijft op de kaart zichtbaar. De voet van het model ligt 0,45 m onder het bemonsterde maaiveld langs de gevels.

## Opbouw en maten

- Hoog middenschip met lang zadeldak. De lagere zijbeuken hebben lessenaarskappen en een rij dwarsgeplaatste zadeldaken. De twee bredere dwarsvolumes aan elke zijkant hebben verder uitstekende gevels.
- Vijfzijdig koor met een lager dak en doorlopende schilden. De noordelijke en zuidelijke sacristie hebben elk hun eigen kap. Bij de zijgevels staan lage toegangen.
- Westgevel met zeven rondbogen, drie lagere dakgevels, zeven rijzige rondboogvensters en het beeld als aangehecht reliëf in de topgevel. Naast het portaal staat de kleine toren met ronde zijkapel.
- Vierkante klokkentoren met geledingen, rondboognissen, galmgaten, vier klokvlakken en een leien tentdak. Op de oostzijde van de hoofdkap staan de dakruiter en de gemetselde schoorsteen.

De BAG en 3D BAG geven de contouren en de lengterichting van de hoofdnok. De AHN-dwarsprofielen en luchtfoto bevestigen de dakvlakken, de rijen dwarsdaken en de plaats van de kleine volumes. Het maaiveld ligt rond NAP +19,30 m. De modelnok van het schip ligt op NAP +40,23 m, die van het koor op +36,68 m. De leien spits loopt in het model tot NAP +64,55 m, afgeleid van de 3D BAG-dakvlakken en de omliggende AHN-cellen. De hoogste losse AHN-cel hoort bij de dunne bekroning. De STL meet 57,53 × 36,60 × 45,70 mm inclusief de voet.

Torenlijsten, galmgaten, vensters, beeldreliëf, portaalbogen, dakruiter en schoorsteen zijn in maat en verhouding uit de beschikbare foto's en lokale hoogteprofielen geschat. Het glas-in-lood, metselwerk, uurwijzers, antennes, dunne kruisen en windvanen vallen onder de printmaat. De galerij blijft open. De bogen krijgen naar binnen toe een afgeschuind plafond, zodat ze zonder ondersteuning kunnen worden geprint.

## Controle

Genereer met node scripts/generate-gerardus-majellakerk-eindhoven.mjs. De generator bevestigt één gesloten volume met genus 0 en geen ondervlakken boven de voet die de grens van 45 graden overschrijden. Het model en de PDOK-gebouwtegel zijn uit noordwest, zuidwest, zuidoost en noordoost naast elkaar bekeken. Stralen door het midden van alle zeven portaalbogen bevestigen minimaal 2,68 m diepte op 0,70 m boven het maaiveld. De beschikbare schuine foto's tonen vooral de plein- en zuidzijde. De achterzijde is gecontroleerd tegen de orthofoto, het AHN en de PDOK-tegel.

Op de 3D-controlekaart is de kerk met toren naast het Sint Gerardusplein bekeken. De preview-uitsnede van 200 × 200 mm op 1:1000 bevat de hele kerk. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100000265491) voor contouren en dakvlakken.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor maaiveld, hoogteprofielen, spits en dakaansluitingen.
- [Gemeentelijke monumentenfiche](https://www.eindhoveninbeeld.com/bestandsbeheer/files/Speciale%20onderwerpen/gem%20monumenten/St.%20Gerardusplein%2025.pdf), [geschiedenis van de Gerarduskerk](https://www.gerarduskerk.nl/geschiedenis-van-de-gerarduskerk/) en [huidige gebruiker](https://www.sportcity.nl/eindhoven/gerarduskerk).
- [Plein- en zuidgevel op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gerardus_Majella,_Eindhoven), [foto van Job van Nes bij BHIC](https://beta.bhic.nl/verhalen/de-gerardus-majellakerk-in-eindhoven) en [historische foto's bij Eindhoven in Beeld](https://www.eindhoveninbeeld.com/photolist_straat.php?straat=St+Gerardusplein), als visuele referentie.
