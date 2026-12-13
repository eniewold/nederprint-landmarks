// Pand 12167581 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167581",
  origin: [121110.33,488650.4],
  groundHeight: 44.395,
  groundSamplePoints: [[3.184,-0.28],[3.228,0.224],[3.14,-0.785],[4.23,-0.372]],
  groundNapM: 1.405,
  parts: [
  {
    vertices: [
      [-1.762,1.157,-0.55],
      [1.924,0.836,-0.55],
      [1.747,-1.182,-0.55],
      [-1.937,-0.861,-0.55],
      [0.774,0.936,-0.55],
      [0.609,-1.083,-0.55],
      [1.924,0.836,2.223],
      [0.774,0.936,2.861],
      [-1.937,-0.861,2.404],
      [0.609,-1.083,2.861],
      [1.747,-1.182,2.229],
      [-1.762,1.157,2.406],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [10,5,2],
      [5,10,9],
      [0,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.751,-1.172],[1.927,0.846]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167581-amsterdam",
  name: "Pand 12167581 (Amsterdam)",
  description: "Pand 12167581 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
