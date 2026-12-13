// Pand 12179537 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179537",
  origin: [121407.12,487040.71],
  groundHeight: 43.84,
  groundSamplePoints: [[-0.136,-3.461],[1.634,-3.506],[-1.906,-3.416],[-0.162,-4.51]],
  groundNapM: 0.85,
  parts: [
  {
    vertices: [
      [3.705,1.861,-0.55],
      [3.435,-2.212,-0.55],
      [-3.645,-2.032,-0.55],
      [-3.354,2.329,-0.55],
      [-3.475,0.519,-0.55],
      [3.598,0.251,-0.55],
      [-3.354,2.329,6.189],
      [-3.475,0.519,7.958],
      [3.435,-2.212,4.983],
      [3.598,0.251,7.993],
      [3.705,1.861,6.421],
      [-3.645,-2.032,4.84],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [6,3,4],
      [4,7,6],
      [5,9,8],
      [8,1,5],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [11,4,2],
      [4,11,7],
      [0,10,5],
      [9,5,10],
      [7,11,8],
      [8,9,7],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.641,-2.021],[3.438,-2.201]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.84,0.545]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179537-amsterdam",
  name: "Pand 12179537 (Amsterdam)",
  description: "Pand 12179537 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
