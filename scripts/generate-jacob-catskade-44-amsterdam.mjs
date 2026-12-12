// Jacob Catskade 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162210",
  origin: [120266.77,488326.73],
  groundHeight: 43.568,
  groundSamplePoints: [[2.698,-7.02],[1.524,-7.471],[3.872,-6.57],[3.074,-8.001]],
  groundNapM: 0.578,
  parts: [
  {
    vertices: [
      [4.561,-4.858,-0.55],
      [-0.134,-6.66,-0.55],
      [-4.553,4.851,-0.55],
      [0.142,6.653,-0.55],
      [3.978,-3.337,-0.55],
      [-0.638,-5.35,-0.55],
      [-0.638,-5.35,14.893],
      [-0.638,-5.35,12.774],
      [1.719,-5.714,12.722],
      [1.719,-5.714,14.937],
      [3.978,-3.337,12.861],
      [3.978,-3.337,14.899],
      [-4.553,4.851,14.535],
      [0.142,6.653,14.549],
      [-0.134,-6.66,12.677],
      [4.561,-4.858,12.749],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [9,7,8],
      [7,9,6],
      [10,11,9],
      [9,8,10],
      [7,2,5],
      [7,6,12],
      [2,7,12],
      [2,12,3],
      [13,3,12],
      [3,13,10],
      [10,4,3],
      [11,10,13],
      [14,5,1],
      [5,14,7],
      [14,1,0],
      [0,15,14],
      [4,10,15],
      [15,0,4],
      [6,9,11],
      [13,12,11],
      [6,11,12],
      [8,7,14],
      [15,10,8],
      [8,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.134,-6.661],[4.562,-4.859]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.66,3.56,0.72],[4.23,6.14,0.58],[7.04,8.96,0.58],[9.86,11.77,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.69,
    sill: true,
    ledge: 3.95,
    top: {"center":2.51,"width":3.95,"peak":15.33,"eave":12.54,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-44-amsterdam",
  name: "Jacob Catskade 44",
  description: "De gevel aan de waterzijde is circa 5,03 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02083/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
