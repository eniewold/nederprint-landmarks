// Prinsenhofssteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171201",
  origin: [121549.05,487170.19],
  groundHeight: 43.493,
  groundSamplePoints: [[-2.169,-5.562],[-1.074,-6.007],[-3.264,-5.117],[-2.565,-6.534]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [0.525,-5.212,-0.55],
      [-3.855,-3.433,-0.55],
      [-0.515,5.22,-0.55],
      [3.83,3.353,-0.55],
      [-3.855,-3.433,9.691],
      [0.525,-5.212,9.636],
      [3.83,3.353,9.542],
      [-0.515,5.22,9.596],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.851,-3.421],[0.529,-5.201]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.43,0.511],[4.51,6.29,0.511],[7.19,8.96,0.511]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.6,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenhofssteeg-3-amsterdam",
  name: "Prinsenhofssteeg 3 (Amsterdam)",
  description: "Prinsenhofssteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004581?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
