// Eerste Breeuwersstraat 58–64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171510",
  origin: [120749.93,488874.9],
  groundHeight: 44.152,
  groundSamplePoints: [[-4.06,1.707],[-3.163,3.84],[-4.957,-0.425],[-5.028,2.114]],
  groundNapM: 1.162,
  parts: [
  {
    vertices: [
      [1.055,-5.425,-0.55],
      [-4.608,-3.079,-0.55],
      [-1.021,5.451,-0.55],
      [4.582,3.094,-0.55],
      [-0.626,-4.728,-0.55],
      [-4.188,-2.077,-0.55],
      [4.582,3.094,16.11],
      [-1.021,5.451,15.949],
      [-4.188,-2.077,15.752],
      [1.055,-5.425,15.889],
      [-4.608,-3.079,13.442],
      [-0.56,-3.923,15.852],
      [-0.56,-3.923,15.196],
      [-0.626,-4.728,13.568],
      [-0.626,-4.728,15.84],
      [-2.132,-2.931,15.811],
    ],
    faces: [
      [4,3,0],
      [4,1,5],
      [3,5,2],
      [3,4,5],
      [2,7,3],
      [6,3,7],
      [8,2,5],
      [2,8,7],
      [3,6,9],
      [9,0,3],
      [10,5,1],
      [5,10,8],
      [14,12,13],
      [12,14,11],
      [13,4,0],
      [13,9,14],
      [9,13,0],
      [10,1,4],
      [4,13,10],
      [12,11,15],
      [7,8,15],
      [9,6,11],
      [11,14,9],
      [7,15,6],
      [11,6,15],
      [10,15,8],
      [15,10,13],
      [15,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.022,5.449],[-4.61,-3.081]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.98,0.72],[4.17,6.15,0.65],[7.16,9.13,0.65],[10.14,12.11,0.65],[13.12,15.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.74,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-5864-amsterdam",
  name: "Eerste Breeuwersstraat 58–64",
  description: "De gevel aan de waterzijde is circa 9,25 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003807/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
