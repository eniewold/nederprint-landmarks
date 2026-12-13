// Willemsstraat 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172766",
  origin: [120584.39,488204.99],
  groundHeight: 43.398,
  groundSamplePoints: [[3.94,0.945],[4.247,-0.337],[3.634,2.226],[4.962,1.189]],
  groundNapM: 0.408,
  parts: [
  {
    vertices: [
      [-3.249,1.938,-0.55],
      [2.014,3.194,-0.55],
      [3.239,-1.932,-0.55],
      [-2.024,-3.189,-0.55],
      [-0.744,2.535,-0.55],
      [0.479,-2.59,-0.55],
      [2.014,3.194,7.707],
      [-0.744,2.535,11.64],
      [3.239,-1.932,7.757],
      [-3.249,1.938,7.876],
      [-2.024,-3.189,7.931],
      [0.479,-2.59,11.693],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.24,-1.932],[2.015,3.194]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.5,0.572],[5.58,7.77,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.41,
    sill: true,
    ledge: 5.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-161-amsterdam",
  name: "Willemsstraat 161 (Amsterdam)",
  description: "Willemsstraat 161 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
