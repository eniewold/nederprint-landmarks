// Wagenstraat 4–6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171571",
  origin: [121756.29,486621.1],
  groundHeight: 43.716,
  groundSamplePoints: [[-1.07,-3.383],[2.285,-4.474],[-4.426,-2.293],[-1.395,-4.382]],
  groundNapM: 0.726,
  parts: [
  {
    vertices: [
      [-5.982,4.326,-0.55],
      [7.45,-0.213,-0.55],
      [6.06,-4.291,-0.55],
      [-7.363,0.069,-0.55],
      [7.45,-0.213,11.563],
      [-5.982,4.326,11.782],
      [6.06,-4.291,11.473],
      [-7.363,0.069,11.688],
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
    line: [[6.058,-4.28],[7.448,-0.201]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.18,0.72],[5.26,7.59,0.58],[8.49,10.82,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.46,
    sill: true,
    ledge: 4.7,
  },
  {
    line: [[-7.364,0.081],[6.058,-4.28]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,4.18,0.574],[5.26,7.6,0.574],[8.5,10.84,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wagenstraat-46-amsterdam",
  name: "Wagenstraat 4–6 (Amsterdam)",
  description: "Wagenstraat 4–6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005347?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
