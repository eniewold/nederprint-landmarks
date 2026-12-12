// Herengracht 585 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178776",
  origin: [121645.56,486495.86],
  groundHeight: 44.338,
  groundSamplePoints: [[1.784,-6.048],[0.906,-6.314],[2.662,-5.783],[2.088,-7.053]],
  groundNapM: 1.348,
  parts: [
  {
    vertices: [
      [3.149,-4.237,-0.55],
      [-0.361,-5.298,-0.55],
      [-3.18,4.216,-0.55],
      [0.408,5.21,-0.55],
      [0.619,4.485,-0.55],
      [2.385,-1.601,-0.55],
      [-3.18,4.216,18.946],
      [-0.361,-5.298,18.635],
      [0.408,5.21,19.748],
      [3.149,-4.237,19.428],
      [0.619,4.485,19.723],
      [0.619,4.485,16.786],
      [-2.367,3.058,19.001],
      [-2.367,3.058,16.798],
      [2.385,-1.601,16.823],
      [-0.57,-2.577,18.842],
      [-0.57,-2.577,16.832],
      [2.223,-2.055,19.444],
      [2.223,-2.055,16.826],
      [2.385,-1.601,19.517],
    ],
    faces: [
      [4,2,3],
      [2,4,5],
      [5,0,1],
      [2,5,1],
      [7,2,1],
      [2,7,6],
      [2,6,3],
      [8,3,6],
      [7,1,0],
      [0,9,7],
      [3,8,11],
      [11,4,3],
      [10,11,8],
      [12,13,11],
      [11,10,12],
      [4,11,5],
      [14,5,11],
      [13,12,15],
      [15,16,13],
      [16,15,18],
      [17,18,15],
      [17,14,18],
      [14,17,19],
      [14,19,9],
      [0,5,14],
      [14,9,0],
      [13,16,14],
      [14,11,13],
      [18,14,16],
      [10,8,12],
      [9,19,17],
      [6,12,8],
      [9,17,15],
      [12,6,15],
      [7,9,15],
      [7,15,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.362,-5.287],[3.148,-4.225]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.87,0.72],[5.06,7.65,0.65],[8.32,10.9,0.65],[11.93,14.51,0.65],[15.29,17.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.79,
    sill: false,
    ledge: 4.11,
    top: {"center":1.83,"width":2.59,"peak":21.18,"eave":18.64,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-585-amsterdam",
  name: "Herengracht 585",
  description: "De gevel aan de waterzijde is circa 3,67 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02175/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
