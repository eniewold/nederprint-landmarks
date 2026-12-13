// Rapenburg 81 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170687",
  origin: [122454.69,487150.09],
  groundHeight: 44.509,
  groundSamplePoints: [[-2.981,-3.484],[-3.786,-2.799],[-2.175,-4.17],[-3.661,-4.284]],
  groundNapM: 1.519,
  parts: [
  {
    vertices: [
      [0.451,3.796,-0.55],
      [3.726,1.117,-0.55],
      [-0.494,-3.842,-0.55],
      [-3.715,-1.099,-0.55],
      [3.726,1.117,8.659],
      [0.451,3.796,8.642],
      [-0.494,-3.842,8.635],
      [-3.715,-1.099,8.619],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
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
    line: [[-3.716,-1.085],[-0.495,-3.827]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.65,0.72],[3.84,5.39,0.65],[6.4,7.94,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.58,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-81-amsterdam",
  name: "Rapenburg 81 (Amsterdam)",
  description: "Rapenburg 81 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
