// Kattenburgergracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180990",
  origin: [122969.57,487082.96],
  groundHeight: 44.985,
  groundSamplePoints: [[-3.938,-6.825],[-4.893,-6.3],[-4.444,-7.745],[-5.398,-7.22]],
  groundNapM: 1.995,
  parts: [
  {
    vertices: [
      [-5.196,-4.582,-0.55],
      [1.051,5.87,-0.55],
      [1.583,6.788,-0.55],
      [5.131,4.814,-0.55],
      [-1.377,-6.681,-0.55],
      [3.57,5.682,-0.55],
      [-3.111,-5.727,-0.55],
      [-5.196,-4.582,11.347],
      [-3.111,-5.727,15.443],
      [-1.377,-6.681,11.892],
      [5.131,4.814,12.302],
      [3.57,5.682,15.504],
      [1.051,5.87,11.592],
      [1.583,6.788,11.587],
      [-1.284,-3.651,14.509],
      [-1.284,-3.651,16.364],
      [-2.644,-4.929,15.447],
      [-1.564,-3.086,15.457],
    ],
    faces: [
      [1,3,4],
      [6,0,1],
      [1,2,5],
      [1,4,6],
      [3,1,5],
      [7,0,6],
      [6,8,7],
      [3,10,9],
      [9,4,3],
      [5,11,10],
      [10,3,5],
      [7,1,0],
      [1,7,12],
      [13,2,1],
      [1,12,13],
      [9,6,4],
      [6,9,8],
      [2,13,5],
      [11,5,13],
      [14,15,16],
      [14,17,15],
      [12,11,13],
      [16,7,8],
      [16,15,17],
      [11,12,17],
      [17,7,16],
      [7,17,12],
      [9,10,14],
      [16,8,14],
      [11,17,10],
      [9,14,8],
      [14,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.197,-4.592],[-1.378,-6.691]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.18,0.65],[7.19,9.17,0.65],[10.18,12.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.8,
    sill: false,
    ledge: 3.54,
    top: {"center":2.18,"width":3.28,"peak":15.19,"eave":12.65,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgergracht-11-amsterdam",
  name: "Kattenburgergracht 11",
  description: "De gevel aan de waterzijde is circa 4,36 m breed met tuitgevel. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01607/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
