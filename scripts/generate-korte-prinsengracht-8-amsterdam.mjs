// Korte Prinsengracht 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176180",
  origin: [121105.06,488364.67],
  groundHeight: 44.829,
  groundSamplePoints: [[6.849,-5.926],[7.409,-4.984],[6.288,-6.868],[7.751,-6.463]],
  groundNapM: 1.839,
  parts: [
  {
    vertices: [
      [-7.118,3.68,-0.55],
      [-4.205,6.831,-0.55],
      [6.811,-3.358,-0.55],
      [4.568,-7.126,-0.55],
      [-0.17,3.098,-0.55],
      [-3.132,-0.006,-0.55],
      [-4.205,6.831,6.869],
      [-7.118,3.68,6.879],
      [-3.132,-0.006,6.879],
      [-3.132,-0.006,15.37],
      [4.568,-7.126,15.297],
      [6.811,-3.358,15.445],
      [-0.17,3.098,15.511],
      [-0.17,3.098,6.869],
    ],
    faces: [
      [5,1,4],
      [5,2,3],
      [1,5,0],
      [2,5,4],
      [6,1,0],
      [0,7,6],
      [5,7,0],
      [7,5,8],
      [8,5,3],
      [8,10,9],
      [10,8,3],
      [2,11,10],
      [10,3,2],
      [9,13,8],
      [13,9,12],
      [1,6,13],
      [13,4,1],
      [13,12,11],
      [2,4,13],
      [13,11,2],
      [7,8,6],
      [13,6,8],
      [9,10,11],
      [11,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.567,-7.12],[6.81,-3.351]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.89,0.72],[4.08,5.97,0.65],[6.98,8.86,0.65],[9.87,11.75,0.65],[12.76,14.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.29,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-8-amsterdam",
  name: "Korte Prinsengracht 8",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00527/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
