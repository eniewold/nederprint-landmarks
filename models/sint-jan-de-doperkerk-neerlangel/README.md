# Sint-Jan de Doperkerk (Neerlangel)

Landmark van de Sint-Jan de Doperkerk aan de Sint Jansstraat 2 in Neerlangel (rijksmonument 32399). Het neogotische schip uit 1869 sluit aan op een romaanse westtoren die later met baksteen is verhoogd.

## Bestanden en plaatsing

- De GLB is één gesloten gebouwvolume in meters. De oorsprong ligt bij de westtoren op RD (172801,282; 424382,914). De X-as wijst oost en de Y-as noord.
- De catalogus-JSON vervangt BAG-pand `0828100001484072` en gebruikt NAP +7,707 m als terugvalhoogte voor het maaiveld.
- De STL is op 1:1000, met een vlakke onderkant. Afmetingen 21,4 × 10,5 × 21,1 mm.
- Genereer de bestanden opnieuw met `node scripts/generate-sint-jan-de-doperkerk-neerlangel.mjs`.

## Bouwvorm en bronnen

Het schip en koor volgen dakvlakken afgeleid uit 3D BAG. Het model bevat het zuidportaal met zadeldak, de steunberen, de drie koorvensters en de romaanse westtoren met twee lagen blind gemodelleerde openingen. De daknok ligt op circa NAP +19,4 m en de overgang van de torenromp naar de spits op circa NAP +22,94 m.

In het hoogtebestand ontbreekt het bovenste deel van de spits gedeeltelijk. De PDOK-uitsnede op 0,5 m bevat binnen de torenvoet een hoogste punt op NAP +28,32 m. Voor de gevelvorm is de steile vierkante dakvorm op de foto gevolgd. De modeltop op NAP +28,50 m is een schatting. De windvaan en het kruis zijn op printschaal weggelaten. Raamtraceringen en het metselwerk zijn vereenvoudigd tot blinde nissen en de hoofdlijnen van de gevel.

- [Rijksmonumentenregister 32399](https://monumentenregister.cultureelerfgoed.nl/monumenten/32399)
- [3D BAG-geometrie](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001484072)
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), DSM met een resolutie van 0,5 m
- [Exterieurfoto, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Neerlangel,_de_kerk_van_Sint-Jan_de_Doper_foto7_2016-04-20_11.35.jpg)

## Controle

De generator meldt `NoError`, één deel en genus 0 voor de kerk. De STL is geometrisch gecontroleerd. De voetafdruk in RD overlapt 95,7% met BAG (doorsnede gedeeld door vereniging). De geïntegreerde kaartcontrole bevestigt plaatsing, de BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten tonen het model rondom. De spits is deels geschat. PrusaSlicer 2.9.7 genereert op 1:1000 G-code zonder steunmateriaal met een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een brim van 3 mm nam de melding over geringe bedhechting weg. Een fysieke proefprint is nog niet uitgevoerd.
