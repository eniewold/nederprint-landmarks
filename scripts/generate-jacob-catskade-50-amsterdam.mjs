// Jacob Catskade 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157193",
  origin: [120253.07,488320.77],
  groundHeight: 43.531,
  groundSamplePoints: [[2.459,-6.409],[1.318,-6.847],[3.6,-5.971],[2.835,-7.39]],
  groundNapM: 0.541,
  parts: [
  {
    vertices: [
      [4.257,-4.272,-0.55],
      [-0.308,-6.024,-0.55],
      [-4.265,4.282,-0.55],
      [0.3,6.034,-0.55],
      [1.146,-5.467,-0.55],
      [-0.852,-4.606,-0.55],
      [0.3,6.034,14.503],
      [-4.265,4.282,14.47],
      [-0.852,-4.606,14.623],
      [-0.852,-4.606,14.893],
      [-0.308,-6.024,12.385],
      [4.257,-4.272,14.994],
      [1.628,-4.88,13.326],
      [1.628,-4.88,14.959],
      [1.146,-5.467,12.658],
      [1.146,-5.467,14.972],
    ],
    faces: [
      [5,3,0],
      [5,4,1],
      [3,5,2],
      [4,5,0],
      [2,7,3],
      [6,3,7],
      [7,2,5],
      [8,9,7],
      [7,5,8],
      [10,5,1],
      [5,10,8],
      [3,6,0],
      [11,0,6],
      [13,8,12],
      [8,13,9],
      [10,1,4],
      [4,14,10],
      [14,4,0],
      [14,11,15],
      [11,14,0],
      [15,12,14],
      [12,15,13],
      [14,12,8],
      [8,10,14],
      [7,9,6],
      [11,6,13],
      [13,15,11],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.307,-6.025],[4.258,-4.273]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.67,3.77,0.72],[4.42,6.48,0.58],[7.38,9.43,0.58],[10.33,12.38,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.3,
    sill: true,
    ledge: 4.14,
    top: {"center":2.44,"width":3.81,"peak":15.69,"eave":13.15,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-50-amsterdam",
  name: "Jacob Catskade 50",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02080/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
