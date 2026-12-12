// IJburglaan 744 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122835",
  origin: [128141.88,485428.82],
  groundHeight: 45.376,
  groundSamplePoints: [[-4.604,-5.249],[-5.619,-4.359],[-3.589,-6.14],[-5.297,-6.039]],
  groundNapM: 2.386,
  parts: [
  {
    vertices: [
      [1.679,6.005,-0.55],
      [5.74,2.444,-0.55],
      [-1.684,-6.018,-0.55],
      [-5.743,-2.457,-0.55],
      [-4.497,-1.036,-0.55],
      [1.389,-2.515,-0.55],
      [1.679,6.005,12.302],
      [-4.497,-1.036,9.304],
      [-4.497,-1.036,12.304],
      [-0.925,-0.446,9.351],
      [-0.925,-0.446,12.317],
      [5.74,2.444,12.333],
      [1.389,-2.515,9.491],
      [1.389,-2.515,12.334],
      [-5.743,-2.457,9.342],
      [-1.684,-6.018,9.584],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,1],
      [11,1,6],
      [10,9,12],
      [12,13,10],
      [1,11,12],
      [12,5,1],
      [13,12,11],
      [7,4,3],
      [3,14,7],
      [14,3,2],
      [2,15,14],
      [5,12,2],
      [15,2,12],
      [6,8,10],
      [13,11,10],
      [6,10,11],
      [7,14,15],
      [12,9,15],
      [7,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.744,-2.454],[-1.684,-6.015]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.89,0.65],[6.9,8.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.34,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-744-amsterdam",
  name: "IJburglaan 744",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000500/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
