// Binnen Bantammerstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181783",
  origin: [121961.95,487438.39],
  groundHeight: 44.883,
  groundSamplePoints: [[1.445,2.003],[2.308,1.381],[0.581,2.624],[2.058,2.855]],
  groundNapM: 1.893,
  parts: [
  {
    vertices: [
      [2.383,-0.332,-0.55],
      [0.749,-2.173,-0.55],
      [-2.283,0.471,-0.55],
      [-1.072,2.153,-0.55],
      [0.749,-2.173,10.261],
      [2.383,-0.332,10.138],
      [-1.072,2.153,10.114],
      [-2.283,0.471,10.219],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.384,-0.336],[-1.071,2.149]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.39,3.49,0.72],[4.44,6.36,0.58],[7.26,9.19,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.11,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-12-amsterdam",
  name: "Binnen Bantammerstraat 12 (Amsterdam)",
  description: "Binnen Bantammerstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00620/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
