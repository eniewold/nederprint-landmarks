// Lijndenstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180801",
  origin: [123962.87,487104.23],
  groundHeight: 43.83,
  groundSamplePoints: [[2.679,-2.718],[1.262,-4.11],[4.097,-1.326],[3.415,-3.467]],
  groundNapM: 0.84,
  parts: [
  {
    vertices: [
      [-1.101,-4.537,-0.55],
      [-4.567,-1.054,-0.55],
      [1.069,4.552,-0.55],
      [4.569,1.03,-0.55],
      [-1.665,1.832,-0.55],
      [4.338,0.803,-0.55],
      [-0.113,-3.566,-0.55],
      [1.069,4.552,14.345],
      [-1.665,1.832,17.705],
      [-4.567,-1.054,13.33],
      [-1.101,-4.537,13.267],
      [-0.113,-3.566,14.748],
      [4.338,0.803,14.613],
      [4.569,1.03,14.331],
      [0.624,-0.447,17.681],
    ],
    faces: [
      [6,1,4],
      [5,2,3],
      [4,5,6],
      [1,6,0],
      [2,5,4],
      [4,8,7],
      [7,2,4],
      [10,1,0],
      [1,10,9],
      [10,0,6],
      [6,11,10],
      [1,9,4],
      [8,4,9],
      [12,6,5],
      [6,12,11],
      [13,5,3],
      [5,13,12],
      [2,7,13],
      [13,3,2],
      [11,12,14],
      [9,10,11],
      [14,8,9],
      [9,11,14],
      [14,12,7],
      [7,8,14],
      [13,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.569,1.029],[1.069,4.551]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.36,0.54],[5.03,7.41,0.54],[8.16,10.55,0.54],[11.45,13.84,0.54]],
    depth: 0.41,
    arch: 0,
    crown: 14.76,
    sill: true,
    ledge: 4.6,
  },
  {
    line: [[-1.102,-4.538],[4.569,1.029]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.05,0.601],[5.13,7.49,0.58],[8.39,10.75,0.58],[11.65,14.01,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijndenstraat-38-amsterdam",
  name: "Lijndenstraat 38 (Amsterdam)",
  description: "Lijndenstraat 38 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00016/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004182?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
