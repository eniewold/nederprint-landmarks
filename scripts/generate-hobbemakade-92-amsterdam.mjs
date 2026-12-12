// Hobbemakade 92 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012233853",
  origin: [120861.76,484974.54],
  groundHeight: 44.305,
  groundSamplePoints: [[2.706,-0.041],[2.713,0.782],[2.698,-0.864],[3.756,-0.05]],
  groundNapM: 1.315,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120857,484969,120867,484980&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "De kleine voorziening aan de kade heeft een gesloten plat dak op circa 2,45 m hoogte. De puntsgewijze AHN6-meting varieert van 2,43 tot 2,47 m. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.01,0.02,0.02],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":12,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.3656,1.6708,2.45],
      [-1.3588,-1.6434,2.45],
      [1.371,1.6169,2.45],
      [1.371,1.6169,-0.55],
      [-1.3588,-1.6434,-0.55],
      [-1.3656,1.6708,-0.55],
      [1.341,-1.674,2.45],
      [1.341,-1.674,-0.55],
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
    line: [[1.341,-1.674],[1.371,1.617]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.5621158127673546]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-92-amsterdam",
  name: "Hobbemakade 92",
  description: "De gevel aan de waterzijde is circa 3,29 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000554/equirectangular/panorama_4000.jpg"],
});
