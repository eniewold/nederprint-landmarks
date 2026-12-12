// Klein kaartverkooppunt op de oostelijke steiger aan het Open Havenfront.
// Lokale oorsprong midden onder de opstal, op het PDOK-wateroppervlak.
import { box, downFaces, hull, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "ticketloket-open-havenfront-amsterdam";
const name = "Ticketloket Open Havenfront";
const base = -0.75;
const deck = 0.33;

// BGT G0363.10d53aa4802e4809bf6febd3204b5bc8 en G0363.0b1567736e1d4511b9c60188367790ff.
// De kleine scheefstand is gemiddeld per zijde. De sokkel verbindt het loket
// ook bij ontbrekende weergave van de aanlegsteiger met het wateroppervlak.
const cabin = rect(-1.135, -1.15, 1.135, 1.15);
const canopy = rect(-1.855, -1.87, 1.855, 1.87);
const body = hull([...ring3(cabin, base), ...ring3(cabin, deck + 2.45)]);
const roof = hull([
  ...ring3(cabin, deck + 1.47),
  ...ring3(canopy, deck + 2.39),
  ...ring3(canopy, deck + 2.69),
]);
const sign = box(-1.1, -1.1, deck + 2.49, 1.1, 1.1, deck + 3.39);
const lightwell = box(-0.57, -0.57, deck + 2.94, 0.57, 0.57, deck + 3.69);

// Afgeschuinde nissen onder de doorlopende luifel. De deur zit aan de
// landzijde. Op de andere zijden liggen loketramen boven de dichte borstwering.
function opening(angle, halfWidth, sill) {
  const edge = (y, head) => [
    [-halfWidth, y, deck + sill], [halfWidth, y, deck + sill],
    [-halfWidth, y, deck + head], [halfWidth, y, deck + head],
  ];
  return hull([...edge(-2, 2.96), ...edge(-0.81, 1.58)]).rotate([0, 0, angle]);
}

const solid = union([body, roof, sign]).subtract(union([
  lightwell, opening(-90, 0.53, 0.11), opening(0, 0.72, 0.74),
  opening(90, 0.65, 0.82), opening(180, 0.72, 0.74),
]));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 ||
    solid.genus() !== 0 || downFaces(solid, base).length !== 0) {
  throw new Error("Onverwachte geometrie van het ticketloket");
}

await writeLandmark({
  slug, title: name, base, nodes: [["building:ticketloket", solid]],
  catalog: {
    name,
    origin: [121761.019, 487827.457],
    xAxis: [1, 0],
    groundHeight: 42.933,
    groundSamplePoints: [[0, 0], [0, -4], [0, 4]],
    replacesBuildings: [],
    description: "Vierkant kaartverkooppunt met loketramen, omgaande luifel en verhoogde reclameband op de rondvaartsteiger bij de Prins Hendrikkade. De basis reikt tot onder het PDOK-waterpeil.",
    realWorld: { highestPointM: 3.72, deckNapM: 0.27, canopyWidthM: 3.71, canopyDepthM: 3.74 },
    sources: [
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/overigbouwwerk",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/gebouwinstallatie",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02671/equirectangular/panorama_2000.jpg",
    ],
  },
});
