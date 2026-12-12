// Pand bij Nieuwe Vaart (235223) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012235223",
  origin: [124190.94,486711.5],
  groundHeight: 43.813,
  groundSamplePoints: [[0.019,-2.843],[0.769,-2.839],[-0.731,-2.847],[0.025,-3.893]],
  groundNapM: 0.823,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=124186,486706,124196,486716&WIDTH=20&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Eenlaags bijgebouw met een plat dak. In de recentste AHN6-meting en het eerdere 3DBAG-model ligt het dak op circa 2.29 m. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.01,0.01,0.02],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":16,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.5039,1.483,2.29],
      [-1.488,-1.501,2.29],
      [1.496,1.499,2.29],
      [1.496,1.499,-0.55],
      [-1.488,-1.501,-0.55],
      [-1.5039,1.483,-0.55],
      [1.512,-1.485,2.29],
      [1.512,-1.485,-0.55],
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
    line: [[-1.488,-1.501],[1.512,-1.485]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.6166578964833931]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-235223-amsterdam",
  name: "Pand bij Nieuwe Vaart (235223)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000205/equirectangular/panorama_4000.jpg"],
});
