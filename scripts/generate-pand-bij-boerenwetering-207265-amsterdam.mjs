// Pand bij Boerenwetering (207265) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012207265",
  origin: [120866.69,484429.76],
  groundHeight: 44.314,
  groundSamplePoints: [[-1.795,-3.122],[-1.217,3.381]],
  groundNapM: 1.324,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120860,484424,120873,484435&WIDTH=26&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Het schuurtje aan de tuinzijde ligt volgens luchtfoto en AHN6 circa 2.99 m terug ten opzichte van het water. Het lage terras voor de gevel blijft open. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.01,0.03,0.34],"coverage":0.532,"kind":"AHN6 DSM 0.5 m","count":25,"roofZones":[]},
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 10 m².",
  parts: [
  {
    vertices: [
      [0.1323,1.9057,2.59],
      [-0.2067,-1.9072,2.59],
      [2.8523,-2.1787,2.59],
      [2.8523,-2.1787,-0.55],
      [-0.2067,-1.9072,-0.55],
      [0.1323,1.9057,-0.55],
      [3.1913,1.6343,2.59],
      [3.1913,1.6343,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.846,2.17],[-3.185,-1.643]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.48327604080692943]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-207265-amsterdam",
  name: "Pand bij Boerenwetering (207265)",
  description: "De gevel aan de waterzijde is circa 3,83 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000070/equirectangular/panorama_4000.jpg"],
});
