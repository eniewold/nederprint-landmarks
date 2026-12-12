import { box, hull, rect, ring3, prism, union, writeLandmark } from "./efteling-kit.mjs";

// Maten in meters, +X langs de gevel naar rechts en +Y naar het binnenterrein.
const base = -.55;
const parts = [], cuts = [];
const block = (x,y,w,d,h,z=base) => parts.push(box(x,y,z,x+w,y+d,h));
function niche(x,y,z,w,h,depth=.34,side=1) {
  // Aflopende bovendorpel, zodat een venster geen vlakke brug nodig heeft.
  cuts.push(hull([-.15,depth].flatMap(d=>[-.5,.5].flatMap(s=>[
    [x+w*s,y+side*d,z],[x+w*s,y+side*d,z+h-1.28*d]
  ]))));
}
function moulding(x,y,w,bottom,top,reach) {
  parts.push(hull([
    ...ring3(rect(x,y+.04,x+w,y+.62),bottom),
    ...ring3(rect(x,y-reach,x+w,y+.62),top-.22),
    ...ring3(rect(x,y-reach,x+w,y+.62),top)
  ]));
}

// De drie traveeën van het hoge huis en de erker van het smalle buurpand
// liggen op één BAG-contour. De achteruitbouw beslaat alleen de rechterhelft.
const slug="prinsengracht-795797-amsterdam";
parts.push(prism([[0,0],[9.032,0],[8.945,17.582],[3.682,17.553],
  [3.704,13.05],[-.096,13.028]],base,2.85));
parts.push(prism([[0,0],[5.60,0],[5.60,13.02],[-.096,13.028]],2.5,11.72));
parts.push(prism([[5.54,0],[9.032,0],[8.969,12.58],[5.54,12.58]],2.5,11.82));

// Langskap met afgeschuind achterschild en dakopbouw op het rechtervlak.
parts.push(hull([...ring3(rect(0,.05,5.6,13.02),11.68),[2.81,1.96,15.58],[2.81,10.29,15.58]]));
block(3.92,3.2,1.68,6.18,14.10,11.5);
block(.15,2.58,1.34,1.06,16.56,11.47);
block(0,0,5.60,3.14,13.15,11.38);
parts.push(hull([...ring3(rect(0,0,5.60,3.14),12.78),...ring3(rect(.22,.62,5.37,2.98),14.93)]));
block(2.15,.02,1.31,1.1,15.61,13.31);

// Kroonlijst met vier getrapte consoles. Een korte makelaar markeert
// de plaats van de hijsbalk op beide huizen.
moulding(.01,0,5.58,12.28,13.12,.34);
moulding(.01,0,5.58,13.08,14.34,.66);
for (const x of [.09,1.72,3.35,4.98]) moulding(x,0,.53,12.03,13.82,.73);
moulding(2.20,0,1.2,14.32,15.47,.56);
for(const [j,x] of [.99,2.72,4.46].entries()){
  niche(x,0,j===2?.18:.86,1.13,j===2?3.15:2.47,j===2?.47:.36);
  niche(x,0,4.06,1.13,2.83);
  niche(x,0,7.53,1.13,2.16);
  niche(x,0,10.2,1.13,1.69);
}
moulding(.02,0,3.68,.46,1.05,.27);

// Voor de erker loopt de schuine console van gevel tot voorrand.
parts.push(hull([...ring3(rect(5.96,.07,8.69,.96),5.36),
  ...ring3(rect(5.96,-1.03,8.69,.96),6.69), ...ring3(rect(5.96,-1.03,8.69,.96),10.02)]));
moulding(5.96,-1.03,2.73,9.76,10.43,.31);
niche(7.325,-1.03,7.44,1.97,2.10,.36);
for (const x of [6.56,8.09]) {
  niche(x,0,x>8?.21:.73,.96,x>8?2.89:2.37);
  niche(x,0,3.65,.96,2.11);
}
moulding(5.61,0,3.39,10.52,11.79,.4);
block(6.78,0,1.07,1.25,12.62,11.26);
for (const x of [1.32,3.98]) for (const z of [3.38,6.62,9.44]) niche(x,13.02,z,1.22,1.86,.31,-1);
for (const x of [6.54,8.09]) for (const z of [3.47,6.54,9.25]) niche(x,12.58,z,.94,1.75,.31,-1);
const catalog={
  name:"Prinsengracht 795–797", origin:[120981.95,486254.67], xAxis:[.66927663,-.74301332],
  groundHeight:43.772, groundOffsetMetres:0,
  groundSamplePoints:[[4.516,-1.35],[2.258,-1.35],[6.774,-1.35],[4.516,-2.4]],
  replacesBuildings:["NL.IMBAG.Pand.0363100012167602"],
  description:"Twee huizen op één perceel met links een hoge lijstgevel met consoles en rechts een smalle gevel met erker. Langskap, dakopbouw en lage achteraanbouw volgen de hoogteverschillen in het AHN.",
  realWorld:{groundNapM:.782, frontWidthM:9.032, ridgeHeightM:15.58,depthM:17.58},
  sources:[
    "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items?bbox=120980,486246,121003,486265&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
    "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand/items?bbox=120980,486246,121003,486265&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167602",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "Gemeente Amsterdam, panoramabeelden 2025, open data CC0",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02627/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02628/equirectangular/panorama_4000.jpg",
  ]
};
const building = union(parts).subtract(union(cuts)).asOriginal().simplify(.001);
if (building.status()!=="NoError" || building.decompose().length!==1)
  throw new Error("Niet één gesloten gebouw");
await writeLandmark({
  slug, base, nodes: [[`building:${catalog.name}`,building]], catalog,
});
