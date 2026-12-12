// Jacob van Lennepkade 277 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162174",
  origin: [119043.88,486109.58],
  groundHeight: 43.623,
  groundSamplePoints: [[-2.661,6.984],[-4.114,6.426],[-1.207,7.542],[-3.037,7.964]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [-5.083,4.6,-0.55],
      [0.73,6.834,-0.55],
      [5.11,-4.575,-0.55],
      [-0.77,-6.845,-0.55],
      [-4.668,3.502,-0.55],
      [-3.044,5.383,-0.55],
      [-3.044,5.383,13.165],
      [-5.083,4.6,13.036],
      [0.73,6.834,15.923],
      [-3.044,5.383,15.923],
      [-3.014,4.182,15.893],
      [5.11,-4.575,15.608],
      [-4.668,3.502,15.892],
      [-0.77,-6.845,15.607],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [2,3,4],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [9,6,10],
      [1,8,11],
      [11,2,1],
      [13,4,3],
      [4,13,12],
      [13,3,2],
      [2,11,13],
      [7,0,4],
      [4,12,7],
      [6,7,12],
      [12,10,6],
      [8,9,10],
      [13,11,10],
      [10,12,13],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.73,6.84],[-5.083,4.607]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.68,0.72],[4.31,6.67,0.65],[7.68,10.05,0.65],[11.06,13.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.34,
    sill: false,
    ledge: 3.92,
    top: {"center":3.11,"width":5.15,"peak":16.73,"eave":14.19,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-277-amsterdam",
  name: "Jacob van Lennepkade 277",
  description: "De gevel aan de waterzijde is circa 6,23 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00459/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
