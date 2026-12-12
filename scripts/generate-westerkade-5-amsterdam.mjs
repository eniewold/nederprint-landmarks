// Westerkade 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168228",
  origin: [120353.06,487793.09],
  groundHeight: 43.868,
  groundSamplePoints: [[4.106,-1.665],[5.392,1.574],[2.82,-4.904],[5.082,-2.052]],
  groundNapM: 0.878,
  parts: [
  {
    vertices: [
      [2.601,-1.816,-0.55],
      [0.282,-7.655,-0.55],
      [-5.423,-5.313,-0.55],
      [-0.281,7.64,-0.55],
      [5.426,5.301,-0.55],
      [2.762,-1.411,-0.55],
      [2.669,-1.376,-0.55],
      [3.397,0.189,-0.55],
      [2.044,-3.218,-0.55],
      [-0.281,7.64,17.697],
      [-5.423,-5.313,17.697],
      [3.397,0.189,12.97],
      [5.426,5.301,12.97],
      [0.282,-7.655,12.97],
      [2.044,-3.218,12.97],
      [2.669,-1.376,16.026],
      [2.762,-1.411,16.038],
      [2.601,-1.816,15.351],
      [0.687,-0.629,15.766],
      [0.687,-0.629,14.669],
      [0.979,-1.936,14.091],
      [0.567,-0.091,14.907],
    ],
    faces: [
      [7,5,6],
      [6,0,8],
      [8,1,2],
      [7,3,4],
      [3,7,6],
      [6,8,2],
      [3,6,2],
      [9,3,2],
      [2,10,9],
      [4,12,11],
      [11,7,4],
      [3,9,12],
      [12,4,3],
      [13,2,1],
      [2,13,10],
      [8,14,13],
      [13,1,8],
      [15,6,5],
      [5,16,15],
      [6,15,17],
      [17,0,6],
      [0,17,14],
      [14,8,0],
      [18,19,20],
      [7,11,5],
      [16,5,11],
      [19,18,21],
      [17,20,14],
      [18,17,15],
      [17,18,20],
      [13,14,20],
      [9,10,21],
      [11,12,21],
      [13,20,10],
      [9,21,12],
      [19,10,20],
      [21,10,19],
      [16,11,15],
      [18,15,21],
      [21,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.279,-7.644],[5.423,5.311]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.72,6.78,0.58],[7.68,9.74,0.58],[10.64,12.7,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.34,
    sill: false,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-5-amsterdam",
  name: "Westerkade 5",
  description: "De gevel aan de waterzijde is circa 13,94 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track15_Sphere_00021/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
