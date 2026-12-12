// Prinsengracht 716 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168251",
  origin: [121449.68,486069.73],
  groundHeight: 43.765,
  groundSamplePoints: [[2.16,8.81],[3.697,8.453],[0.622,9.168],[2.398,9.833]],
  groundNapM: 0.775,
  parts: [
  {
    vertices: [
      [-1.221,8.225,-0.55],
      [4.928,6.794,-0.55],
      [1.677,-7.323,-0.55],
      [-2.661,-6.322,-0.55],
      [-3.297,-9.083,-0.55],
      [-5.111,-8.665,-0.55],
      [-1.158,-6.669,-0.55],
      [1.975,7.481,-0.55],
      [-2.661,-6.322,15.038],
      [-1.158,-6.669,17.319],
      [-5.111,-8.665,12.257],
      [-3.297,-9.083,15.009],
      [1.975,7.481,17.282],
      [-1.221,8.225,12.429],
      [4.928,6.794,12.61],
      [1.677,-7.323,12.837],
    ],
    faces: [
      [7,6,3],
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [0,3,5],
      [1,6,7],
      [8,3,6],
      [6,9,8],
      [10,5,4],
      [4,11,10],
      [3,8,11],
      [11,4,3],
      [0,13,7],
      [12,7,13],
      [7,12,14],
      [14,1,7],
      [10,0,5],
      [0,10,13],
      [1,14,2],
      [15,2,14],
      [15,6,2],
      [6,15,9],
      [8,10,11],
      [8,9,12],
      [10,8,13],
      [8,12,13],
      [14,12,9],
      [9,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.929,6.78],[-1.221,8.211]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.65,0.72],[4.73,6.8,0.58],[7.7,9.76,0.58],[10.66,12.73,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.37,
    sill: true,
    ledge: 4.17,
    top: {"center":3.16,"width":5.23,"peak":17.04,"eave":13.22,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-716-amsterdam",
  name: "Prinsengracht 716",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01321/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
