// Houthavenkade 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243793",
  origin: [120363.81,489798.23],
  groundHeight: 43.697,
  groundSamplePoints: [[4.068,-4.876],[3.128,-5.663],[5.009,-4.089],[4.742,-5.682]],
  groundNapM: 0.707,
  parts: [
  {
    vertices: [
      [-5.091,2.269,-0.55],
      [-1.329,5.416,-0.55],
      [5.083,-2.264,-0.55],
      [1.32,-5.411,-0.55],
      [-4.221,1.226,-0.55],
      [-3.309,3.759,-0.55],
      [3.122,-3.905,-0.55],
      [-3.309,3.759,13.206],
      [-5.091,2.269,13.197],
      [-1.329,5.416,14.582],
      [-3.309,3.759,17.861],
      [3.122,-3.905,17.839],
      [5.083,-2.264,14.592],
      [-4.221,1.226,13.147],
      [-2.465,2.753,17.858],
      [-2.465,2.753,13.159],
      [-4.221,1.226,14.706],
      [1.32,-5.411,14.656],
    ],
    faces: [
      [4,0,5],
      [4,2,6],
      [4,6,3],
      [1,4,5],
      [2,4,1],
      [0,8,5],
      [7,5,8],
      [7,10,9],
      [1,5,7],
      [7,9,1],
      [12,6,2],
      [6,12,11],
      [1,9,2],
      [12,2,9],
      [13,0,4],
      [0,13,8],
      [13,16,15],
      [14,15,16],
      [14,7,15],
      [7,14,10],
      [17,3,6],
      [6,11,17],
      [13,4,3],
      [13,17,16],
      [17,13,3],
      [8,13,15],
      [15,7,8],
      [12,9,14],
      [14,11,12],
      [10,14,9],
      [16,17,11],
      [11,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.321,-5.415],[5.083,-2.267]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.98,0.65],[6.99,8.88,0.65],[9.89,11.78,0.65],[12.79,14.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.32,
    sill: false,
    ledge: 3.42,
    top: {"center":2.45,"width":3.83,"peak":18.11,"eave":15.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "houthavenkade-51-amsterdam",
  name: "Houthavenkade 51",
  description: "De gevel aan de waterzijde is circa 4,91 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00884/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
