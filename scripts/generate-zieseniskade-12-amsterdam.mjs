// Zieseniskade 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172190",
  origin: [120823.62,486134.86],
  groundHeight: 43.371,
  groundSamplePoints: [[3.475,4.241],[4.635,3.263],[2.314,5.219],[4.151,5.044]],
  groundNapM: 0.381,
  parts: [
  {
    vertices: [
      [0.284,5.158,-0.55],
      [5.0,1.34,-0.55],
      [-0.265,-5.117,-0.55],
      [-5.012,-1.427,-0.55],
      [-2.274,1.978,-0.55],
      [4.146,2.032,-0.55],
      [2.698,-1.484,-0.55],
      [0.284,5.158,17.984],
      [-2.274,1.978,17.979],
      [-2.274,1.978,19.465],
      [1.999,-0.998,17.989],
      [1.999,-0.998,19.284],
      [-5.012,-1.427,18.128],
      [1.999,-0.998,16.868],
      [4.146,2.032,17.469],
      [4.146,2.032,17.941],
      [2.698,-1.484,17.991],
      [2.698,-1.484,15.217],
      [5.0,1.34,15.327],
      [-0.265,-5.117,18.15],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [2,4,6],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [8,4,3],
      [3,12,8],
      [14,15,10],
      [10,13,14],
      [11,10,15],
      [13,10,16],
      [16,17,13],
      [5,14,18],
      [18,1,5],
      [12,3,2],
      [2,19,12],
      [1,18,17],
      [17,6,1],
      [17,16,19],
      [2,6,17],
      [17,19,2],
      [0,7,14],
      [14,5,0],
      [15,14,7],
      [14,13,18],
      [17,18,13],
      [8,12,10],
      [19,16,10],
      [19,10,12],
      [9,11,7],
      [15,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.926,1.253],[0.284,5.164]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.02,0.72],[5.1,7.52,0.58],[8.42,10.83,0.58],[11.73,14.15,0.58],[15.05,17.47,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 18.11,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "zieseniskade-12-amsterdam",
  name: "Zieseniskade 12",
  description: "De gevel aan de waterzijde is circa 6,07 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01439/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
