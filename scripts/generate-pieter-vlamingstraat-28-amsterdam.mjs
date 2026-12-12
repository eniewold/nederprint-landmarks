// Pieter Vlamingstraat 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098648",
  origin: [123507.45,486386.06],
  groundHeight: 43.439,
  groundSamplePoints: [[-2.177,6.415],[-1.002,6.837],[-3.352,5.993],[-2.532,7.403]],
  groundNapM: 0.449,
  parts: [
  {
    vertices: [
      [-4.074,4.299,-0.55],
      [0.627,5.989,-0.55],
      [4.082,-4.35,-0.55],
      [-0.653,-5.934,-0.55],
      [-3.7,3.182,-0.55],
      [1.27,4.064,-0.55],
      [3.751,-3.359,-0.55],
      [-0.995,-4.912,-0.55],
      [1.27,4.064,16.082],
      [1.27,4.064,15.034],
      [0.627,5.989,12.654],
      [3.751,-3.359,15.077],
      [-0.995,-4.912,15.17],
      [-0.653,-5.934,12.201],
      [-4.074,4.299,12.748],
      [4.082,-4.35,12.193],
      [-3.7,3.182,15.123],
      [-3.7,3.182,14.739],
      [-1.325,4.87,15.067],
      [-1.325,4.87,13.36],
      [0.283,4.371,15.046],
    ],
    faces: [
      [4,0,1],
      [3,6,2],
      [6,3,7],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [1,10,5],
      [9,5,10],
      [8,9,10],
      [5,9,6],
      [11,6,9],
      [13,7,3],
      [7,13,12],
      [0,14,10],
      [10,1,0],
      [15,3,2],
      [3,15,13],
      [6,11,15],
      [15,2,6],
      [17,4,7],
      [17,12,16],
      [12,17,7],
      [14,0,4],
      [4,17,14],
      [17,16,18],
      [18,19,17],
      [18,20,19],
      [9,8,20],
      [13,11,12],
      [11,13,15],
      [14,17,19],
      [20,8,10],
      [10,14,19],
      [19,20,10],
      [12,11,9],
      [18,16,20],
      [9,20,16],
      [12,9,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.63,5.989],[-4.07,4.3]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.7,0.72],[4.78,6.88,0.58],[7.78,9.89,0.58],[10.79,12.89,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.53,
    sill: true,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-vlamingstraat-28-amsterdam",
  name: "Pieter Vlamingstraat 28",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003674/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
