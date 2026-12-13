// Leeuwenwerf 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180561",
  origin: [123262.86,487340.79],
  groundHeight: 44.234,
  groundSamplePoints: [[4.765,4.822],[3.326,6.243],[6.204,3.401],[5.503,5.569]],
  groundNapM: 1.244,
  parts: [
  {
    vertices: [
      [-0.935,-6.697,-0.55],
      [-6.693,-1.013,-0.55],
      [0.938,6.714,-0.55],
      [6.695,1.029,-0.55],
      [0.938,6.714,14.112],
      [-6.693,-1.013,14.126],
      [-0.935,-6.697,14.107],
      [6.695,1.029,14.093],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [6,1,0],
      [1,6,5],
      [3,7,0],
      [6,0,7],
      [4,2,1],
      [1,5,4],
      [2,4,7],
      [7,3,2],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.694,1.019],[0.938,6.704]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.65,0.609],[3.84,5.47,0.609],[6.48,8.12,0.609],[9.13,10.77,0.609],[11.78,13.42,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 14.06,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[-6.693,-1.023],[-0.936,-6.708]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.65,0.609],[3.84,5.48,0.609],[6.49,8.13,0.609],[9.14,10.78,0.609],[11.79,13.43,0.609]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leeuwenwerf-48-amsterdam",
  name: "Leeuwenwerf 48 (Amsterdam)",
  description: "Leeuwenwerf 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005358?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
