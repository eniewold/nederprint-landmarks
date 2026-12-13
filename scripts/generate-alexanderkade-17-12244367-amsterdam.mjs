// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244367",
  origin: [123277.82,486327.82],
  groundHeight: 44.154,
  groundSamplePoints: [[2.802,2.784],[2.29,3.298],[3.313,2.27],[3.546,3.524]],
  groundNapM: 1.164,
  parts: [
  {
    vertices: [
      [-0.823,-2.864,-0.55],
      [-2.868,-0.808,-0.55],
      [0.818,2.86,-0.55],
      [2.864,0.804,-0.55],
      [-2.868,-0.808,2.502],
      [-0.823,-2.864,2.509],
      [2.864,0.804,2.627],
      [0.818,2.86,2.62],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.867,0.804],[0.822,2.86]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244367-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
