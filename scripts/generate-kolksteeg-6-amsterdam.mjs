// Kolksteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179974",
  origin: [121511.54,487707.57],
  groundHeight: 44.851,
  groundSamplePoints: [[-2.171,-4.197],[-1.006,-4.519],[-3.335,-3.875],[-2.451,-5.209]],
  groundNapM: 1.861,
  parts: [
  {
    vertices: [
      [-0.277,3.761,-0.55],
      [4.047,1.946,-0.55],
      [0.52,-3.557,-0.55],
      [-4.139,-2.265,-0.55],
      [4.047,1.946,7.127],
      [-0.277,3.761,7.137],
      [0.52,-3.557,6.888],
      [-4.139,-2.265,6.875],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.14,-2.251],[0.519,-3.541]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.64,0.525],[4.72,6.22,0.525]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.86,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "kolksteeg-6-amsterdam",
  name: "Kolksteeg 6 (Amsterdam)",
  description: "Kolksteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004027?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
