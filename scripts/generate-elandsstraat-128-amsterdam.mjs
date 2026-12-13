// Elandsstraat 128 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168943",
  origin: [120400.89,487053.36],
  groundHeight: 43.598,
  groundSamplePoints: [[3.398,1.764],[4.275,0.076],[2.521,3.452],[4.33,2.248]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [-3.946,2.224,-0.55],
      [0.446,4.506,-0.55],
      [3.955,-2.247,-0.55],
      [-0.459,-4.54,-0.55],
      [1.897,-3.317,-0.55],
      [-1.573,3.457,-0.55],
      [-1.573,3.457,7.028],
      [-3.946,2.224,3.248],
      [0.446,4.506,3.556],
      [3.955,-2.247,3.52],
      [-0.459,-4.54,3.305],
      [1.897,-3.317,7.058],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.954,-2.235],[0.446,4.518]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.65,0.581]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.29,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-128-amsterdam",
  name: "Elandsstraat 128 (Amsterdam)",
  description: "Elandsstraat 128 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
