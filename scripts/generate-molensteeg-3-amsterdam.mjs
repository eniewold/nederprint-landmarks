// Molensteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177910",
  origin: [121802.19,487420.64],
  groundHeight: 44.731,
  groundSamplePoints: [[2.874,5.873],[2.062,6.155],[3.686,5.592],[3.218,6.866]],
  groundNapM: 1.741,
  parts: [
  {
    vertices: [
      [0.809,5.164,-0.55],
      [4.055,4.039,-0.55],
      [-0.768,-5.219,-0.55],
      [-4.049,-3.82,-0.55],
      [4.055,4.039,2.534],
      [0.809,5.164,2.611],
      [-0.768,-5.219,3.042],
      [-4.049,-3.82,3.11],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.049,-3.823],[-0.769,-5.223]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.055,4.035],[0.808,5.161]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "molensteeg-3-amsterdam",
  name: "Molensteeg 3 (Amsterdam)",
  description: "Molensteeg 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003801?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
