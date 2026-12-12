// Amstel 138 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177695",
  origin: [121708.81,486666.12],
  groundHeight: 43.567,
  groundSamplePoints: [[1.013,6.189],[2.775,5.987],[-0.748,6.39],[1.132,7.232]],
  groundNapM: 0.577,
  parts: [
  {
    vertices: [
      [-2.545,5.009,-0.55],
      [-2.506,5.22,-0.55],
      [4.384,4.432,-0.55],
      [2.724,-5.344,-0.55],
      [-4.496,-4.25,-0.55],
      [-2.701,5.032,-0.55],
      [0.997,4.819,-0.55],
      [-0.793,-4.811,-0.55],
      [-0.793,-4.811,18.435],
      [2.724,-5.344,12.499],
      [-4.496,-4.25,12.211],
      [4.384,4.432,12.709],
      [-2.701,5.032,12.278],
      [0.997,4.819,18.388],
      [-2.506,5.22,12.54],
      [-2.545,5.009,12.54],
    ],
    faces: [
      [6,2,3],
      [0,4,5],
      [0,1,6],
      [6,3,7],
      [4,0,7],
      [0,6,7],
      [9,7,3],
      [7,9,8],
      [10,4,7],
      [7,8,10],
      [2,11,9],
      [9,3,2],
      [10,5,4],
      [5,10,12],
      [6,13,11],
      [11,2,6],
      [14,1,0],
      [0,15,14],
      [5,12,0],
      [15,0,12],
      [1,14,6],
      [13,6,14],
      [8,9,11],
      [11,13,8],
      [13,14,15],
      [15,12,10],
      [10,8,13],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.383,4.445],[-2.663,5.25]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.14,0.72],[4.22,5.78,0.58],[6.68,8.24,0.58],[9.14,10.69,0.58],[11.59,13.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.51,
    sill: true,
    ledge: 3.38,
    top: {"center":3.55,"width":6.01,"peak":18.61,"eave":13.36,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-138-amsterdam",
  name: "Amstel 138",
  description: "De gevel aan de waterzijde is circa 7,09 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01148/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
