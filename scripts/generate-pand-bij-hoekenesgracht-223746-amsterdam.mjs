// Pand bij Hoekenesgracht (223746) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012223746",
  origin: [115241.47,484874.06],
  groundHeight: 41.613,
  groundSamplePoints: [[-1.788,2.679],[0.113,-3.22]],
  groundNapM: -1.377,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=115236,484868,115247,484880&WIDTH=22&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Lage houten berging. Zadeldak volgens het gemeentelijke panorama en de dwarssnede van AHN6, met een nok op circa 2,55 m. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.03,0.06,0.09],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":22,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.6874,-0.4825,2.55],
      [1.6437,0.5915,2.55],
      [-2.206,1.126,2.2238],
      [-2.206,1.126,-0.55],
      [1.6437,0.5915,-0.55],
      [-1.6874,-0.4825,-0.55],
      [1.1251,2.2,2.2238],
      [1.1251,2.2,-0.55],
      [-1.1329,-2.2023,2.2012],
      [-1.1329,-2.2023,-0.55],
      [2.1992,-1.1311,2.2007],
      [2.1992,-1.1311,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,1,0],
      [5,4,9],
      [10,1,8],
      [9,4,11],
      [3,5,2],
      [2,5,0],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [5,9,0],
      [0,9,8],
      [9,11,8],
      [8,11,10],
      [11,4,10],
      [10,4,1],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.206,1.126],[-1.133,-2.202]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.5290702206001717]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-223746-amsterdam",
  name: "Pand bij Hoekenesgracht (223746)",
  description: "De gevel aan de waterzijde is circa 3,5 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000256/equirectangular/panorama_4000.jpg"],
});
