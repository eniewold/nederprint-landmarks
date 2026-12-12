// Reguliersgracht 83 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177811",
  origin: [121569.39,486021.28],
  groundHeight: 43.569,
  groundSamplePoints: [[-5.028,-0.504],[-4.981,-1.351],[-5.075,0.342],[-6.076,-0.563]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [4.102,-1.168,-0.55],
      [-3.586,-2.108,-0.55],
      [-3.775,1.276,-0.55],
      [3.254,2.136,-0.55],
      [1.75,1.952,-0.55],
      [2.613,-1.351,-0.55],
      [-3.678,-0.463,-0.55],
      [3.254,2.136,8.519],
      [1.75,1.952,8.551],
      [2.191,0.263,12.174],
      [2.191,0.263,8.618],
      [1.75,1.952,9.404],
      [-3.678,-0.463,12.144],
      [-3.586,-2.108,9.549],
      [-3.775,1.276,9.364],
      [4.102,-1.168,8.65],
      [2.613,-1.351,8.681],
      [2.613,-1.351,9.566],
    ],
    faces: [
      [5,3,0],
      [6,5,1],
      [4,6,2],
      [3,5,4],
      [6,4,5],
      [4,8,7],
      [7,3,4],
      [8,11,10],
      [9,10,11],
      [13,6,1],
      [6,13,12],
      [14,2,6],
      [6,12,14],
      [3,7,0],
      [15,0,7],
      [2,14,8],
      [8,4,2],
      [11,8,14],
      [16,1,5],
      [16,17,13],
      [1,16,13],
      [15,5,0],
      [5,15,16],
      [10,9,17],
      [17,16,10],
      [12,9,11],
      [11,14,12],
      [13,9,12],
      [9,13,17],
      [7,8,10],
      [16,15,10],
      [7,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.774,1.263],[-3.586,-2.122]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.77,0.58],[7.67,9.64,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.28,
    sill: true,
    ledge: 4.23,
    top: {"center":1.7,"width":2.31,"peak":14.78,"eave":10.13,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-83-amsterdam",
  name: "Reguliersgracht 83",
  description: "De gevel aan de waterzijde is circa 3,39 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00723/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
