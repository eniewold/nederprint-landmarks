// Binnen Bantammerstraat 16–18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182979",
  origin: [121973.3,487429.4],
  groundHeight: 44.821,
  groundSamplePoints: [[1.437,2.934],[-1.973,5.292],[4.847,0.577],[2.034,3.798]],
  groundNapM: 1.831,
  parts: [
  {
    vertices: [
      [-7.971,4.495,-0.55],
      [-6.15,6.544,-0.55],
      [2.52,0.514,-0.55],
      [7.488,-2.887,-0.55],
      [4.404,-6.359,-0.55],
      [-6.15,6.544,12.607],
      [-7.971,4.495,12.607],
      [2.52,0.514,12.595],
      [4.404,-6.359,12.588],
      [7.488,-2.887,12.588],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [5,1,0],
      [0,6,5],
      [1,5,7],
      [7,2,1],
      [8,0,4],
      [0,8,6],
      [3,9,8],
      [8,4,3],
      [2,7,9],
      [9,3,2],
      [6,8,7],
      [7,5,6],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.489,-2.891],[-6.15,6.539]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.96,0.641],[4.15,6.06,0.641],[7.07,8.99,0.641],[10.0,11.91,0.641]],
    depth: 0.41,
    arch: 0,
    crown: 12.55,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-1618-amsterdam",
  name: "Binnen Bantammerstraat 16–18 (Amsterdam)",
  description: "Binnen Bantammerstraat 16–18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00623/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
