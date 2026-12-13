// Pand 12186097 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186097",
  origin: [121854.28,487051.14],
  groundHeight: 44.89,
  groundSamplePoints: [[26.577,6.878],[26.373,9.445],[25.122,11.929],[26.169,12.012]],
  groundNapM: 1.9,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-18.355,5.8,4.18],
      [-19.46,2.45,4.18],
      [-16.38,5.15,4.18],
      [-16.38,5.15,-0.55],
      [-19.46,2.45,-0.55],
      [-18.355,5.8,-0.55],
      [-17.49,1.795,4.18],
      [-17.49,1.795,-0.55],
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
    line: [[-17.49,1.795],[-16.38,5.15]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.5,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 4.14,
    sill: false,
    ledge: null,
  },
  {
    line: [[-18.355,5.8],[-19.46,2.45]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.5,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12186097-amsterdam",
  name: "Pand 12186097 (Amsterdam)",
  description: "Pand 12186097 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
