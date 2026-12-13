// Pand 12178742 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178742",
  origin: [121585.94,487218.72],
  groundHeight: 44.575,
  groundSamplePoints: [[-0.981,-1.584],[-2.237,-0.808],[0.276,-2.36],[-1.532,-2.477]],
  groundNapM: 1.585,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121580,487213,121592,487224&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-2.245,1.985,5.181],
      [-2.785,1.115,5.181],
      [2.24,-1.99,5.181],
      [2.24,-1.99,-0.55],
      [-2.785,1.115,-0.55],
      [-2.245,1.985,-0.55],
      [2.78,-1.12,5.181],
      [2.78,-1.12,-0.55],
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
    line: [[-2.784,1.117],[2.242,-1.988]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.5,0.626]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178742-amsterdam",
  name: "Pand 12178742 (Amsterdam)",
  description: "Pand 12178742 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
