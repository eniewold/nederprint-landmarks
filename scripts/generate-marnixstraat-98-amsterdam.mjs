// Marnixstraat 98 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174985",
  origin: [120411.19,488023.07],
  groundHeight: 44.335,
  groundSamplePoints: [[6.241,-2.529],[6.806,-1.11],[5.676,-3.949],[7.216,-2.917]],
  groundNapM: 1.345,
  parts: [
  {
    vertices: [
      [6.039,0.617,-0.55],
      [3.857,-4.868,-0.55],
      [-6.101,-0.816,-0.55],
      [-3.856,4.867,-0.55],
      [5.828,0.927,-0.55],
      [5.625,0.796,-0.55],
      [4.036,-4.416,-0.55],
      [-4.845,2.363,-0.55],
      [-6.101,-0.816,13.476],
      [3.857,-4.868,13.299],
      [4.036,-4.416,13.661],
      [4.036,-4.416,13.864],
      [3.926,-4.373,13.864],
      [5.828,0.927,14.121],
      [-3.856,4.867,14.186],
      [5.625,0.796,14.363],
      [-4.845,2.363,17.449],
      [6.039,0.617,13.592],
      [3.118,-0.838,17.351],
    ],
    faces: [
      [3,4,5],
      [5,0,6],
      [6,1,2],
      [7,3,5],
      [7,6,2],
      [6,7,5],
      [9,2,1],
      [2,9,8],
      [10,11,9],
      [1,6,9],
      [10,9,6],
      [10,12,11],
      [3,14,13],
      [13,4,3],
      [13,5,4],
      [5,13,15],
      [14,3,7],
      [7,16,14],
      [8,7,2],
      [7,8,16],
      [5,15,17],
      [17,0,5],
      [0,17,6],
      [10,6,17],
      [9,16,8],
      [12,9,11],
      [16,12,18],
      [16,9,12],
      [10,17,12],
      [18,12,15],
      [15,12,17],
      [14,16,18],
      [15,13,14],
      [14,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.857,-4.869],[6.116,0.809]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.71,0.641],[4.79,7.1,0.58],[8.0,10.32,0.58],[11.22,13.54,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.46,
    sill: true,
    ledge: 4.51,
  },
  {
    line: [[-3.855,4.867],[-6.101,-0.816]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.08,0.641],[5.16,7.55,0.58],[8.45,10.84,0.58],[11.74,14.12,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-98-amsterdam",
  name: "Marnixstraat 98 (Amsterdam)",
  description: "Marnixstraat 98 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00143/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
