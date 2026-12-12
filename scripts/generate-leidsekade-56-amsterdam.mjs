// Leidsekade 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174455",
  origin: [120394.73,486587.45],
  groundHeight: 43.409,
  groundSamplePoints: [[-7.718,-3.527],[-6.896,-4.796],[-8.541,-2.259],[-8.599,-4.098]],
  groundNapM: 0.419,
  parts: [
  {
    vertices: [
      [7.72,-0.207,-0.55],
      [-4.94,-5.334,-0.55],
      [-8.229,-0.258,-0.55],
      [5.312,5.543,-0.55],
      [6.444,2.84,-0.55],
      [-6.648,-2.698,-0.55],
      [6.444,2.84,20.784],
      [5.312,5.543,17.351],
      [-8.229,-0.258,17.339],
      [-6.648,-2.698,20.695],
      [-4.94,-5.334,17.229],
      [7.72,-0.207,17.076],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,3],
      [7,3,8],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [10,6,9],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.23,-0.256],[-4.941,-5.33]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.96,0.72],[5.04,7.41,0.58],[8.31,10.69,0.58],[11.59,13.96,0.58],[14.86,17.23,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.87,
    sill: true,
    ledge: 4.48,
    top: {"center":3.02,"width":4.97,"peak":24.04,"eave":17.72,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekade-56-amsterdam",
  name: "Leidsekade 56",
  description: "De gevel aan de waterzijde is circa 6,05 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00257/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
