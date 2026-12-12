// Westlandgracht 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077915",
  origin: [118140.55,485246.83],
  groundHeight: 43.615,
  groundSamplePoints: [[-6.849,-0.016],[-6.854,1.512],[-6.845,-1.543],[-7.899,-0.019]],
  groundNapM: 0.625,
  parts: [
  {
    vertices: [
      [5.502,-3.06,-0.55],
      [-5.486,-3.075,-0.55],
      [-5.503,3.034,-0.55],
      [5.487,3.05,-0.55],
      [1.195,3.044,-0.55],
      [1.536,-3.065,-0.55],
      [-2.259,-3.071,-0.55],
      [-2.281,3.039,-0.55],
      [1.573,-1.588,14.941],
      [1.573,-1.588,12.516],
      [1.195,-1.191,12.524],
      [1.195,-1.191,15.155],
      [-5.503,3.034,12.787],
      [-5.486,-3.075,12.764],
      [-2.281,3.039,17.122],
      [5.502,-3.06,12.435],
      [5.487,3.05,12.445],
      [1.195,3.044,12.53],
      [1.195,3.044,15.158],
      [-2.259,-3.071,17.106],
      [1.536,-3.065,12.514],
      [1.536,-3.065,14.961],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [5,4,3],
      [3,0,5],
      [4,6,7],
      [6,4,5],
      [10,11,8],
      [8,9,10],
      [13,2,1],
      [2,13,12],
      [2,12,7],
      [14,7,12],
      [3,16,15],
      [15,0,3],
      [4,17,16],
      [16,3,4],
      [17,18,11],
      [11,10,17],
      [13,1,6],
      [6,19,13],
      [7,14,17],
      [17,4,7],
      [18,17,14],
      [20,6,5],
      [20,21,19],
      [6,20,19],
      [15,5,0],
      [5,15,20],
      [9,8,20],
      [21,20,8],
      [19,14,12],
      [12,13,19],
      [14,19,11],
      [11,18,14],
      [21,8,11],
      [21,11,19],
      [17,10,16],
      [15,16,9],
      [9,20,15],
      [9,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.508,3.043],[-5.491,-3.067]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.72],[4.37,6.5,0.65],[7.51,9.65,0.65],[10.66,12.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.43,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-51-amsterdam",
  name: "Westlandgracht 51",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00282/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
