# Die Port van Cleve (Amsterdam)

De gevel naast Magna Plaza heeft vier hoge bogen, twee erkers en een getrapte middentop. Aan de Spuistraat staan twee verschillende gevels met daartussen en achter de voorbouw terugliggende dakdelen.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012175580`. Het nulpunt is RD (121173.66, 487471.17) op maaiveld (circa NAP 0.969 m). De generator werkt in lokale gevelassen en draait de geometrie 61.6° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 28.56 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De profielen van de dubbele erkers en de top zijn vereenvoudigd. De sierbeelden en afzonderlijke lobben van de vensters zijn te fijn voor deze schaal. De wand aan Magna Plaza blijft blind. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-nieuwezijds-voorburgwal-178-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](nieuwezijds-voorburgwal-178-amsterdam.glb), [catalogus en bronlinks](nieuwezijds-voorburgwal-178-amsterdam.json) en [printbestand](nieuwezijds-voorburgwal-178-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 40,4 × 38,9 × 29,1 mm. De geometrie telt 5456 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
