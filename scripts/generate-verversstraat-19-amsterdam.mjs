// Verversstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178108",
  origin: [121784.23,486935.41],
  groundHeight: 44.009,
  groundSamplePoints: [[-3.175,2.166],[-3.873,1.141],[-2.478,3.191],[-4.043,2.756]],
  groundNapM: 1.019,
  parts: [
  {
    vertices: [
      [0.68,-3.442,-0.55],
      [-3.454,-0.643,-0.55],
      [-0.663,3.456,-0.55],
      [3.466,0.636,-0.55],
      [0.68,-3.442,7.897],
      [3.466,0.636,7.794],
      [-0.663,3.456,8.091],
      [-3.454,-0.643,8.194],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.664,3.456],[-3.454,-0.644]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.47,0.539],[3.66,5.03,0.539],[6.04,7.42,0.539]],
    depth: 0.41,
    arch: 0,
    crown: 8.06,
    sill: false,
    ledge: 2.99,
  },
  {
    line: [[0.68,-3.442],[3.465,0.637]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.63,0.537],[4.82,7.17,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-19-amsterdam",
  name: "Verversstraat 19 (Amsterdam)",
  description: "Verversstraat 19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
