// Admiralengracht 214 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012070977",
  origin: [118862.71,487351.66],
  groundHeight: 43.518,
  groundSamplePoints: [[-6.673,-1.203],[-6.396,-2.743],[-6.95,0.338],[-7.706,-1.389]],
  groundNapM: 0.528,
  parts: [
  {
    vertices: [
      [5.891,-2.131,-0.55],
      [-4.79,-4.051,-0.55],
      [-5.897,2.11,-0.55],
      [4.781,4.031,-0.55],
      [1.787,3.492,-0.55],
      [2.246,-2.786,-0.55],
      [0.18,-3.158,-0.55],
      [-2.09,-3.566,-0.55],
      [-3.183,2.599,-0.55],
      [-0.871,3.014,-0.55],
      [4.781,4.031,12.3],
      [1.787,3.492,12.305],
      [5.891,-2.131,12.282],
      [-5.897,2.11,14.196],
      [-4.79,-4.051,14.186],
      [-2.09,-3.566,17.379],
      [-0.871,3.014,14.728],
      [-3.183,2.599,17.407],
      [0.18,-3.158,14.748],
      [1.787,3.492,14.602],
      [2.246,-2.786,14.65],
      [2.246,-2.786,12.287],
    ],
    faces: [
      [4,3,0],
      [8,7,2],
      [7,1,2],
      [4,5,9],
      [5,4,0],
      [7,8,6],
      [6,9,5],
      [9,6,8],
      [4,11,10],
      [10,3,4],
      [3,10,12],
      [12,0,3],
      [14,2,1],
      [2,14,13],
      [14,1,7],
      [7,15,14],
      [8,17,16],
      [16,9,8],
      [2,13,8],
      [17,8,13],
      [18,7,6],
      [7,18,15],
      [9,16,11],
      [11,4,9],
      [19,11,16],
      [11,19,21],
      [20,21,19],
      [12,5,0],
      [5,12,21],
      [21,6,5],
      [21,20,18],
      [6,21,18],
      [15,17,13],
      [13,14,15],
      [16,17,18],
      [15,18,17],
      [10,11,12],
      [21,12,11],
      [19,16,20],
      [18,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.898,2.117],[-4.79,-4.045]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.76,0.65],[6.77,8.55,0.65],[9.56,11.34,0.65],[12.35,14.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.77,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-214-amsterdam",
  name: "Admiralengracht 214",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00223/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
