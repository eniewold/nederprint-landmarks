// Tuinstraat 64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174315",
  origin: [120698.13,487856.72],
  groundHeight: 43.752,
  groundSamplePoints: [[-7.0,-2.382],[-6.508,-3.709],[-7.493,-1.055],[-7.985,-2.748]],
  groundNapM: 0.762,
  parts: [
  {
    vertices: [
      [4.475,4.824,-0.55],
      [6.406,-1.155,-0.55],
      [0.78,-3.245,-0.55],
      [0.54,-2.598,-0.55],
      [-4.748,-4.559,-0.55],
      [-6.718,0.748,-0.55],
      [0.589,3.384,-0.55],
      [0.589,3.384,8.268],
      [-6.718,0.748,8.28],
      [4.475,4.824,8.263],
      [-4.748,-4.559,8.097],
      [0.54,-2.598,8.09],
      [0.78,-3.245,8.068],
      [6.406,-1.155,8.061],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,6,0],
      [3,5,6],
      [1,3,6],
      [5,8,7],
      [7,6,5],
      [6,7,9],
      [9,0,6],
      [10,5,4],
      [5,10,8],
      [11,4,3],
      [4,11,10],
      [12,3,2],
      [3,12,11],
      [13,2,1],
      [2,13,12],
      [0,9,13],
      [13,1,0],
      [11,12,13],
      [8,10,11],
      [13,9,7],
      [8,11,7],
      [13,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.719,0.741],[-4.75,-4.567]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.34,0.607],[5.42,7.45,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.09,
    sill: true,
    ledge: 4.86,
  },
  {
    line: [[-4.75,-4.567],[0.538,-2.605]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.33,0.605],[5.41,7.43,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-64-amsterdam",
  name: "Tuinstraat 64 (Amsterdam)",
  description: "Tuinstraat 64 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
