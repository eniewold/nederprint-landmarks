// Westermarkt 68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174405",
  origin: [120733.48,487507.69],
  groundHeight: 44.634,
  groundSamplePoints: [[-0.121,-2.173],[-1.604,-2.09],[1.361,-2.255],[-0.18,-3.221]],
  groundNapM: 1.644,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120727,487503,120740,487512&WIDTH=26&HEIGHT=18&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-3.01,-0.66,3.657],
      [2.92,-0.99,3.657],
      [3.01,0.66,3.657],
      [3.01,0.66,-0.55],
      [2.92,-0.99,-0.55],
      [-3.01,-0.66,-0.55],
      [-2.92,0.99,3.657],
      [-2.92,0.99,-0.55],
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
    line: [[-3.012,-0.66],[2.919,-0.99]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.628]],
    depth: 0.41,
    arch: 0,
    crown: 3.62,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-68-amsterdam",
  name: "Westermarkt 68 (Amsterdam)",
  description: "Westermarkt 68 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/02/06/TMX7316010203-002960/pano_0000_000177/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2"],
});
