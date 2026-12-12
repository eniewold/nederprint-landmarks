// Admiralengracht 181 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090356",
  origin: [118856.53,486989.61],
  groundHeight: 43.394,
  groundSamplePoints: [[5.877,1.05],[6.19,-0.697],[5.563,2.797],[6.91,1.235]],
  groundNapM: 0.404,
  parts: [
  {
    vertices: [
      [-5.172,2.667,-0.55],
      [3.921,4.3,-0.55],
      [5.176,-2.689,-0.55],
      [-3.532,-4.253,-0.55],
      [-3.922,-4.303,-0.55],
      [1.308,-3.383,-0.55],
      [-4.334,2.818,-0.55],
      [-4.334,2.818,12.446],
      [-5.172,2.667,12.437],
      [3.921,4.3,15.013],
      [-4.334,2.818,14.961],
      [-3.922,-4.303,12.398],
      [-3.532,-4.253,12.402],
      [-1.363,-0.448,12.45],
      [-1.363,-0.448,14.99],
      [-0.237,-0.406,12.461],
      [-0.237,-0.406,14.997],
      [5.176,-2.689,15.04],
      [1.308,-3.383,15.016],
      [1.308,-3.383,12.454],
      [-0.466,-1.433,14.998],
      [-0.466,-1.433,12.452],
    ],
    faces: [
      [0,3,4],
      [3,0,6],
      [5,1,2],
      [3,6,5],
      [1,5,6],
      [0,8,6],
      [7,6,8],
      [7,10,9],
      [1,6,7],
      [7,9,1],
      [11,4,3],
      [3,12,11],
      [10,7,13],
      [13,14,10],
      [14,13,15],
      [15,16,14],
      [11,0,4],
      [0,11,8],
      [1,9,2],
      [17,2,9],
      [19,5,2],
      [19,17,18],
      [17,19,2],
      [12,3,5],
      [5,19,12],
      [20,21,19],
      [19,18,20],
      [20,15,21],
      [15,20,16],
      [10,14,16],
      [17,9,16],
      [20,18,16],
      [10,16,9],
      [17,16,18],
      [12,19,21],
      [8,11,13],
      [13,7,8],
      [21,15,13],
      [12,13,11],
      [21,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.175,-2.683],[3.921,4.306]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.25,2.55,0.72],[3.74,5.56,0.65],[6.57,8.39,0.65],[9.65,11.47,0.65],[12.23,14.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.98,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-181-amsterdam",
  name: "Admiralengracht 181",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00138/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
