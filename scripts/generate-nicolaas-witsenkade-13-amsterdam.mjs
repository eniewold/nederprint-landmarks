// Nicolaas Witsenkade 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179374",
  origin: [121435.78,485730.74],
  groundHeight: 43.574,
  groundSamplePoints: [[-0.666,-8.722],[-2.287,-8.546],[0.955,-8.898],[-0.78,-9.766]],
  groundNapM: 0.584,
  parts: [
  {
    vertices: [
      [-3.763,-7.025,-0.55],
      [-2.034,9.779,-0.55],
      [0.752,9.494,-0.55],
      [0.317,5.253,-0.55],
      [4.019,4.872,-0.55],
      [2.722,-7.73,-0.55],
      [-2.551,4.746,-0.55],
      [2.374,5.042,-0.55],
      [4.019,4.872,18.569],
      [2.374,5.042,15.481],
      [2.374,5.042,18.576],
      [-2.034,9.779,15.46],
      [-2.551,4.746,15.506],
      [0.317,5.253,15.489],
      [0.752,9.494,15.45],
      [2.722,-7.73,18.63],
      [-2.551,4.746,18.6],
      [-3.763,-7.025,18.657],
    ],
    faces: [
      [3,1,2],
      [5,7,4],
      [3,5,0],
      [1,3,6],
      [5,3,7],
      [6,3,0],
      [9,10,8],
      [4,7,9],
      [9,8,4],
      [11,1,6],
      [6,12,11],
      [2,14,3],
      [13,3,14],
      [1,11,14],
      [14,2,1],
      [4,8,5],
      [15,5,8],
      [3,13,9],
      [9,7,3],
      [12,16,10],
      [10,9,12],
      [12,6,0],
      [12,17,16],
      [17,12,0],
      [15,0,5],
      [0,15,17],
      [14,11,13],
      [12,9,13],
      [12,13,11],
      [10,16,15],
      [15,8,10],
      [17,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.763,-7.028],[2.722,-7.732]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.46,6.44,0.58],[7.34,9.32,0.58],[10.22,12.19,0.58],[13.09,15.07,0.58],[15.97,17.95,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.59,
    sill: true,
    ledge: 3.9,
    top: {"center":3.26,"width":5.44,"peak":21.0,"eave":18.44,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-13-amsterdam",
  name: "Nicolaas Witsenkade 13",
  description: "De gevel aan de waterzijde is circa 6,52 m breed met halsgevel. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00823/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
