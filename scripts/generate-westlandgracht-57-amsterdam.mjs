// Westlandgracht 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100270",
  origin: [118140.59,485228.5],
  groundHeight: 43.618,
  groundSamplePoints: [[-6.84,-0.015],[-6.845,1.513],[-6.836,-1.542],[-7.89,-0.018]],
  groundNapM: 0.628,
  parts: [
  {
    vertices: [
      [5.512,-3.058,-0.55],
      [-5.478,-3.075,-0.55],
      [-5.495,3.036,-0.55],
      [5.496,3.053,-0.55],
      [-2.232,-3.069,-0.55],
      [-2.192,3.041,-0.55],
      [1.799,3.047,-0.55],
      [1.817,-3.063,-0.55],
      [1.799,3.047,14.843],
      [1.799,3.047,12.621],
      [-2.192,3.041,17.11],
      [5.496,3.053,12.523],
      [-5.478,-3.075,12.744],
      [-2.232,-3.069,17.077],
      [-2.232,-3.069,17.176],
      [-2.181,-2.604,17.143],
      [5.512,-3.058,12.539],
      [-5.495,3.036,12.702],
      [1.817,-3.063,12.637],
      [1.817,-3.063,14.876],
    ],
    faces: [
      [4,1,2],
      [3,7,6],
      [7,3,0],
      [5,4,2],
      [6,7,5],
      [4,5,7],
      [5,10,9],
      [9,6,5],
      [8,9,10],
      [6,9,11],
      [11,3,6],
      [12,1,4],
      [4,13,12],
      [13,14,15],
      [3,11,0],
      [16,0,11],
      [17,2,1],
      [1,12,17],
      [16,7,0],
      [7,16,18],
      [2,17,5],
      [10,5,17],
      [9,8,18],
      [19,18,8],
      [18,4,7],
      [13,19,14],
      [4,18,13],
      [19,13,18],
      [15,17,12],
      [12,13,15],
      [17,15,10],
      [16,11,18],
      [9,18,11],
      [8,10,15],
      [14,19,15],
      [8,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.499,3.044],[-5.482,-3.066]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.47,0.65],[7.48,9.6,0.65],[10.61,12.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.37,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-57-amsterdam",
  name: "Westlandgracht 57",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00278/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
