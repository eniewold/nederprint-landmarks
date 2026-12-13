// Damstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179178",
  origin: [121434.44,487269.16],
  groundHeight: 44.736,
  groundSamplePoints: [[1.999,3.748],[1.074,4.275],[2.924,3.22],[2.519,4.66]],
  groundNapM: 1.746,
  parts: [
  {
    vertices: [
      [0.525,-3.569,-0.55],
      [-3.186,-1.633,-0.55],
      [-0.523,3.619,-0.55],
      [3.176,1.509,-0.55],
      [1.67,2.368,-0.55],
      [-1.004,-2.771,-0.55],
      [1.67,2.368,14.537],
      [-0.523,3.619,14.252],
      [3.176,1.509,14.019],
      [-3.186,-1.633,14.271],
      [-1.004,-2.771,14.548],
      [0.525,-3.569,14.033],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.18,1.52],[-0.52,3.63]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.41,3.81,0.72],[4.73,7.0,0.58],[7.9,10.17,0.58],[11.07,13.34,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.26,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-8-amsterdam",
  name: "Damstraat 8 (Amsterdam)",
  description: "Damstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02271/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
