// Jacob van Lennepkade 159 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166249",
  origin: [119414.15,486252.46],
  groundHeight: 43.745,
  groundSamplePoints: [[-2.809,7.293],[-1.722,7.712],[-3.896,6.875],[-3.186,8.273]],
  groundNapM: 0.755,
  parts: [
  {
    vertices: [
      [-4.499,5.185,-0.55],
      [-0.15,6.859,-0.55],
      [4.488,-5.201,-0.55],
      [0.141,-6.873,-0.55],
      [-2.804,5.837,-0.55],
      [0.239,5.847,-0.55],
      [-2.974,5.635,15.655],
      [-2.974,5.635,13.577],
      [-2.804,5.837,13.231],
      [-2.804,5.837,15.659],
      [-0.712,5.528,15.624],
      [0.141,-6.873,15.224],
      [4.488,-5.201,15.223],
      [0.239,5.847,15.622],
      [-0.15,6.859,12.911],
      [-4.499,5.185,15.659],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [3,0,4],
      [4,5,3],
      [8,9,7],
      [6,7,9],
      [6,10,7],
      [12,3,2],
      [3,12,11],
      [1,14,5],
      [13,5,14],
      [11,0,3],
      [0,11,15],
      [4,8,14],
      [14,1,4],
      [5,13,12],
      [12,2,5],
      [0,15,8],
      [8,4,0],
      [9,8,15],
      [10,13,14],
      [8,7,10],
      [10,14,8],
      [12,13,10],
      [6,15,10],
      [6,9,15],
      [12,10,11],
      [11,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.15,6.87],[-4.498,5.197]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.51,3.37,0.72],[4.3,6.64,0.65],[7.65,10.0,0.65],[11.01,13.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.28,
    sill: false,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-159-amsterdam",
  name: "Jacob van Lennepkade 159",
  description: "De gevel aan de waterzijde is circa 4,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00419/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
