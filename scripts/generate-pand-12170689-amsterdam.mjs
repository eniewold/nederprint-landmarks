// Pand 12170689 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170689",
  origin: [122468.56,487166.09],
  groundHeight: 44.504,
  groundSamplePoints: [[0.626,-7.563],[-3.194,-12.474],[4.445,-2.651],[1.455,-8.207]],
  groundNapM: 1.514,
  parts: [
  {
    vertices: [
      [-9.023,-10.526,-0.55],
      [5.797,16.438,-0.55],
      [10.304,13.875,-0.55],
      [4.951,4.453,-0.55],
      [7.2,3.074,-0.55],
      [-8.079,-16.571,-0.55],
      [-11.532,-13.747,-0.55],
      [4.951,4.453,4.164],
      [10.304,13.875,4.138],
      [7.2,3.074,4.128],
      [5.797,16.438,4.21],
      [-9.023,-10.526,4.278],
      [-11.532,-13.747,4.296],
      [-8.079,-16.571,4.237],
    ],
    faces: [
      [3,1,2],
      [0,4,5],
      [5,6,0],
      [1,3,0],
      [4,0,3],
      [2,8,3],
      [7,3,8],
      [3,7,9],
      [9,4,3],
      [10,1,0],
      [0,11,10],
      [1,10,8],
      [8,2,1],
      [11,0,6],
      [6,12,11],
      [13,6,5],
      [6,13,12],
      [4,9,5],
      [13,5,9],
      [11,12,13],
      [8,10,7],
      [13,9,11],
      [11,7,10],
      [7,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.079,-16.557],[7.199,3.089]],
    margin: 0.44,
    bays: 11,
    entrance: 5,
    storeys: [[0.53,3.47,0.569]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.11,
    sill: true,
    ledge: null,
  },
  {
    line: [[10.303,13.89],[5.797,16.452]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.47,0.563]],
    depth: 0.34,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170689-amsterdam",
  name: "Pand 12170689 (Amsterdam)",
  description: "Pand 12170689 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 11 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
