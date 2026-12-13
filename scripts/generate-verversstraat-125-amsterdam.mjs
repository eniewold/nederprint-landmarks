// Verversstraat 125 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178987",
  origin: [121735.77,486862.72],
  groundHeight: 43.863,
  groundSamplePoints: [[2.122,3.103],[3.791,1.98],[0.454,4.226],[2.709,3.974]],
  groundNapM: 0.873,
  parts: [
  {
    vertices: [
      [4.707,-0.276,-0.55],
      [1.979,-4.212,-0.55],
      [-4.694,0.197,-0.55],
      [-1.967,4.216,-0.55],
      [1.979,-4.212,7.979],
      [4.707,-0.276,7.986],
      [-1.967,4.216,8.026],
      [-4.694,0.197,8.018],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.705,-0.263],[-1.968,4.229]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.44,0.606],[3.63,4.97,0.606],[5.98,7.31,0.606]],
    depth: 0.41,
    arch: 0,
    crown: 7.95,
    sill: false,
    ledge: 2.96,
  },
  {
    line: [[-1.968,4.229],[-4.696,0.21]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.527],[3.64,4.98,0.527],[5.99,7.34,0.527]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-125-amsterdam",
  name: "Verversstraat 125 (Amsterdam)",
  description: "Verversstraat 125 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
