# De Burcht (Amsterdam)

De poort staat naast vier brede venstervakken. De kantelen, de vensters in de toren, het trappenhuis en de lage uitbouw aan de achterzijde zijn apart opgebouwd.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012170603`. Het nulpunt is RD (122560.95, 486794.88) op maaiveld (circa NAP 0.337 m). De generator werkt in lokale gevelassen en draait de geometrie -30.1° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 26.39 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De poort is verdiept. De traptreden vóór de gevel vallen buiten de pandcontour. De kantelen en de torenbekroning zijn grover uitgevoerd dan op de referentiebeelden. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-henri-polaklaan-9-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](henri-polaklaan-9-amsterdam.glb), [catalogus en bronlinks](henri-polaklaan-9-amsterdam.json) en [printbestand](henri-polaklaan-9-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 29,4 × 32,8 × 26,9 mm. De geometrie telt 4736 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
