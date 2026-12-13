// Grote Wittenburgerstraat 43–47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180574",
  origin: [123224.66,487136.87],
  groundHeight: 43.944,
  groundSamplePoints: [[-7.92,1.458],[-8.664,2.2],[-1.967,7.428],[-2.71,8.17]],
  groundNapM: 0.954,
  parts: [
  {
    vertices: [
      [1.966,9.471,-0.55],
      [9.999,1.426,-0.55],
      [3.82,-4.77,-0.55],
      [2.557,-3.507,-0.55],
      [-3.17,-9.249,-0.55],
      [-9.941,-2.469,-0.55],
      [9.999,1.426,14.01],
      [1.966,9.471,14.029],
      [-9.941,-2.469,14.029],
      [-3.17,-9.249,14.013],
      [2.557,-3.507,14.013],
      [3.82,-4.77,14.01],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,9],
      [9,4,3],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.171,-9.26],[2.556,-3.518]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.31,0.61],[4.5,6.77,0.61],[7.78,10.05,0.61],[11.06,13.33,0.61]],
    depth: 0.41,
    arch: 0,
    crown: 13.97,
    sill: false,
    ledge: 3.83,
  },
  {
    line: [[-9.941,-2.48],[-3.171,-9.26]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.31,0.676],[4.5,6.77,0.65],[7.78,10.05,0.65],[11.06,13.34,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.966,9.46],[-9.941,-2.48]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.31,0.647],[4.5,6.78,0.647],[7.79,10.06,0.647],[11.07,13.35,0.647]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-wittenburgerstraat-4347-amsterdam",
  name: "Grote Wittenburgerstraat 43–47 (Amsterdam)",
  description: "Grote Wittenburgerstraat 43–47 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
