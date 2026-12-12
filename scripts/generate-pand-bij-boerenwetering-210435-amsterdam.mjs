// Pand bij Boerenwetering (210435) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012210435",
  origin: [120867.03,484433.57],
  groundHeight: 44.146,
  groundSamplePoints: [[-1.219,3.384],[-1.796,-3.119]],
  groundNapM: 1.156,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120860,484428,120874,484439&WIDTH=28&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Het schuurtje aan de tuinzijde ligt volgens luchtfoto en AHN6 circa 2.76 m terug ten opzichte van het water. Het lage terras voor de gevel blijft open. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.02,0.03,0.05],"coverage":0.566,"kind":"AHN6 DSM 0.5 m","count":30,"roofZones":[]},
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 9 m².",
  parts: [
  {
    vertices: [
      [-0.0988,1.9288,2.79],
      [-0.4368,-1.8842,2.79],
      [3.1892,1.6368,2.79],
      [3.1892,1.6368,-0.55],
      [-0.4368,-1.8842,-0.55],
      [-0.0988,1.9288,-0.55],
      [2.8512,-2.1762,2.79],
      [2.8512,-2.1762,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.848,2.173],[-3.186,-1.64]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.4832872047100505]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-210435-amsterdam",
  name: "Pand bij Boerenwetering (210435)",
  description: "De gevel aan de waterzijde is circa 3,83 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000071/equirectangular/panorama_4000.jpg"],
});
