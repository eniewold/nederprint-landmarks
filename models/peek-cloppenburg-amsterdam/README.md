# Peek & Cloppenburg aan Dam 20 (Amsterdam)

Het warenhuis van A.J. Joling uit 1914–1917, tussen de Dam, het Rokin,
de Kromelleboogsteeg en de Kalverstraat. Het is rijksmonument 518421.
Het model vervangt alleen BAG-pand `NL.IMBAG.Pand.0363100012175378`.
Het bouwjaar volgt het monumentenregister.

## Bestanden en plaatsing

- `peek-cloppenburg-amsterdam.glb` bevat één gesloten gebouwonderdeel
  in meters met Y omhoog.
- `peek-cloppenburg-amsterdam.json` plaatst de hoek Dam–Rokin op
  RD `[121327.313, 487311.285]`. Lokaal wijst +X langs de Dam naar de
  Kalverstraat en +Y naar de Kromelleboogsteeg. Z = 0 ligt circa
  op NAP +2,06 m. Vier PDOK-terreinpunten op de Dam gaven 44,93 tot
  45,00 m ellipsoïdische hoogte. De laagste is de terugvalhoogte.
- `peek-cloppenburg-amsterdam-1-1000.stl` is de losse print in
  millimeters, circa 44,5 × 31,3 × 33,8 mm, met de voet op Z = 0.

Genereer de bestanden met
`node scripts/generate-peek-cloppenburg-amsterdam.mjs`.

## Bouw en bronnen

PDOK BAG en BGT geven de buitencontour. De luchtfoto en het AHN-DSM
geven de oriëntatie, nokken en hoogtes van de twee samenlopende
schildkappen. De lagere dakvleugel en technische opbouwen aan de
Kromelleboogsteeg zijn uit het AHN en de luchtfoto afgeleid.

- **Damzijde.** Elf traveeën met kolossale pilasters, een
  middenrisaliet met een rond venster en een vereenvoudigd
  timpaanreliëf, winkelpuien en twee afgeschuinde hoekgalerijen.
  Onder de vier openingen rond de twee hoekpijlers blijft ruimte.
- **Rokin.** Negen traveeën, inclusief het risaliet met een tuitgevel
  bij de steeg, het hoofdvenster met zijlichten en de diepe entree.
- **Kalverstraat en Kromelleboogsteeg.** De gevels volgen de
  verspringende en gebogen rooilijn. De lagere achtervleugel,
  dakkapellen aan de zijden en twee ventilatietorentjes op de nok zijn
  gemodelleerd.

De gevelindeling volgt foto's en het monumentenregister. Los
beeldhouwwerk, letters, fijne roeden en het opengewerkte patroon
van de balustrades zijn vereenvoudigd of weggelaten. De open
hoekgalerijen hebben oplopende plafonds voor print op schaal 1:1000.

## Controle

- Eén gesloten manifold met status `NoError` en 9.838 driehoeken.
  Genus 4 komt van de vier openingen naast de twee hoekpijlers.
  De STL heeft geen vrijliggende neerwaartse vlakken steiler dan 45°.
- Op 4.104 geldige punten uit het 0,5 m AHN-DSM is de mediane absolute
  hoogteafwijking 1,40 m. Circa 70% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast de PDOK-gebouwtegel bekeken.
  De plaatsingstest controleert het BAG-nummer, de hoge ventilatiekap
  en het open volume van beide hoekgalerijen vóór en na printondersteuning.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Rijksmonumentenregister, monument 518421](https://monumentenregister.cultureelerfgoed.nl/monumenten/518421)
- [Amsterdam Monumentenstad, Dam 20](https://amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6842)
- [Amsterdam op de kaart, Peek & Cloppenburg](https://amsterdamopdekaart.nl/1850-1940/Dam/Peek_Cloppenburg)
- [Gevel- en detailfoto's](https://manchesterhistory.net/architecture/1920/peekcloppenburg.html)
- [Wikimedia Commons, Peek & Cloppenburg Amsterdam](https://commons.wikimedia.org/wiki/Category:Peek_%26_Cloppenburg,_Amsterdam)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012175378](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175378)
