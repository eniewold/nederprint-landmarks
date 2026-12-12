// Pand bij Noordelijke Singel (249769) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249769",
  origin: [121901.4,491337.44],
  groundHeight: 43.456,
  groundSamplePoints: [[-2.252,0.678],[-2.475,-0.051],[-2.028,1.408]],
  groundNapM: 0.466,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121896,491332,121906,491343&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Eenlaags bijgebouw met een plat dak. In de recentste AHN6-meting en het eerdere 3DBAG-model ligt het dak op circa 2.40 m. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.06,0.35,1.22],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":6,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [-0.514,1.742,2.4],
      [-1.408,-1.1761,2.4],
      [0.5018,-1.7393,2.4],
      [0.5018,-1.7393,-0.55],
      [-1.408,-1.1761,-0.55],
      [-0.514,1.742,-0.55],
      [1.3997,1.1881,2.4],
      [1.3997,1.1881,-0.55],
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
    line: [[-0.514,1.742],[-1.408,-1.176]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.6061841047219565]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-249769-amsterdam",
  name: "Pand bij Noordelijke Singel (249769)",
  description: "De gevel aan de waterzijde is circa 3,05 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000311/equirectangular/panorama_4000.jpg"],
});
