// Oudezijds Voorburgwal 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178027",
  origin: [121809.24,487629.81],
  groundHeight: 43.99,
  groundSamplePoints: [[4.706,-3.087],[5.872,-1.427],[3.54,-4.747],[5.565,-3.691]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [1.361,-5.495,-0.55],
      [-5.778,-0.882,-0.55],
      [-1.407,5.573,-0.55],
      [5.934,1.012,-0.55],
      [5.861,0.972,-0.55],
      [-5.55,-1.03,-0.55],
      [-4.108,1.584,-0.55],
      [3.182,-2.878,-0.55],
      [5.934,1.012,10.314],
      [-1.407,5.573,10.058],
      [5.861,0.972,10.424],
      [-4.108,1.584,9.863],
      [-4.108,1.584,17.351],
      [-3.895,1.453,10.565],
      [-3.895,1.453,17.356],
      [3.182,-2.878,17.517],
      [-5.778,-0.882,9.242],
      [-5.55,-1.03,10.006],
      [-5.55,-1.03,11.809],
      [1.361,-5.495,11.595],
    ],
    faces: [
      [6,5,1],
      [4,2,3],
      [5,7,0],
      [7,2,4],
      [6,7,5],
      [2,7,6],
      [2,9,3],
      [8,3,9],
      [8,4,3],
      [4,8,10],
      [11,2,6],
      [11,12,9],
      [2,11,9],
      [12,11,13],
      [13,14,12],
      [4,10,7],
      [15,7,10],
      [16,6,1],
      [6,16,11],
      [16,1,5],
      [5,17,16],
      [18,13,17],
      [13,18,14],
      [7,15,19],
      [19,0,7],
      [17,5,0],
      [17,19,18],
      [19,17,0],
      [12,14,9],
      [8,9,10],
      [14,15,9],
      [10,9,15],
      [17,13,11],
      [11,16,17],
      [14,19,15],
      [19,14,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.269,-5.631],[5.934,1.009]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.35,6.15,0.58],[7.05,8.84,0.58],[9.74,11.54,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.18,
    sill: true,
    ledge: 3.79,
    top: {"center":4.06,"width":7.03,"peak":17.14,"eave":12.03,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-14-amsterdam",
  name: "Oudezijds Voorburgwal 14",
  description: "De gevel aan de waterzijde is circa 8,11 m breed met tuitgevel. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01978/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
