// Marnixkade 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173744",
  origin: [120585.85,488512.36],
  groundHeight: 43.408,
  groundSamplePoints: [[-7.402,2.943],[-6.837,4.344],[-7.967,1.543],[-8.376,3.336]],
  groundNapM: 0.418,
  parts: [
  {
    vertices: [
      [-5.021,5.24,-0.55],
      [7.258,0.367,-0.55],
      [5.051,-5.254,-0.55],
      [-7.281,-0.363,-0.55],
      [-3.884,-1.71,-0.55],
      [-5.435,-1.095,-0.55],
      [-6.509,1.549,-0.55],
      [-1.567,3.87,-0.55],
      [3.929,1.688,-0.55],
      [1.63,-3.896,-0.55],
      [1.63,-3.896,17.465],
      [5.051,-5.254,12.175],
      [7.258,0.367,12.511],
      [3.929,1.688,17.66],
      [-1.567,3.87,17.686],
      [-3.884,-1.71,17.49],
      [-5.021,5.24,13.63],
      [-6.509,1.549,13.545],
      [-6.509,1.549,14.517],
      [-5.419,1.835,14.546],
      [-7.281,-0.363,15.153],
      [-5.435,-1.095,15.669],
    ],
    faces: [
      [6,5,3],
      [6,0,7],
      [8,1,2],
      [6,4,5],
      [4,7,9],
      [9,8,2],
      [7,4,6],
      [8,9,7],
      [11,9,2],
      [9,11,10],
      [1,12,11],
      [11,2,1],
      [8,13,12],
      [12,1,8],
      [7,14,13],
      [13,8,7],
      [10,4,9],
      [4,10,15],
      [0,16,7],
      [14,7,16],
      [18,19,17],
      [17,0,6],
      [0,17,16],
      [17,6,3],
      [17,20,18],
      [20,17,3],
      [20,3,5],
      [5,21,20],
      [21,5,4],
      [4,15,21],
      [10,11,12],
      [12,13,10],
      [18,20,21],
      [21,19,18],
      [19,14,16],
      [16,17,19],
      [14,21,15],
      [21,14,19],
      [10,13,14],
      [14,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.02,5.24],[-7.28,-0.363]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.22,0.58],[8.12,10.37,0.58],[11.27,13.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.16,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-6-amsterdam",
  name: "Marnixkade 6",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02224/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
