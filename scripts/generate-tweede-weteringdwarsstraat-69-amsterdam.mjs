// Tweede Weteringdwarsstraat 69 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175971",
  origin: [121171.38,486058.57],
  groundHeight: 43.91,
  groundSamplePoints: [[-1.716,-7.565],[-0.707,-7.767],[-2.724,-7.364],[-1.921,-8.595]],
  groundNapM: 0.92,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.565,-6.63,13.301],
      [3.505,6.845,13.301],
      [0.93,5.05,13.301],
      [0.93,5.05,-0.55],
      [3.505,6.845,-0.55],
      [0.565,-6.63,-0.55],
      [1.42,7.3,13.301],
      [1.42,7.3,-0.55],
      [-1.005,5.47,13.301],
      [-3.47,-5.825,13.301],
      [-3.47,-5.825,-0.55],
      [-1.005,5.47,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,9,2],
      [3,10,11],
      [0,2,9],
      [10,3,5],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [3,11,2],
      [2,11,8],
      [11,10,8],
      [8,10,9],
      [10,5,9],
      [9,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.469,-5.839],[0.566,-6.644]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.61,0.72],[4.69,6.73,0.58],[7.63,9.68,0.58],[10.58,12.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.26,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-69-amsterdam",
  name: "Tweede Weteringdwarsstraat 69 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 69 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00504/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2"],
});
