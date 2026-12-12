// Zeeburgerpad 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078338",
  origin: [124334.14,486666.4],
  groundHeight: 43.268,
  groundSamplePoints: [[0.872,12.391],[-1.683,12.356],[3.427,12.426]],
  groundNapM: 0.278,
  parts: [
  {
    vertices: [
      [6.309,-9.162,-0.55],
      [-8.281,-9.362,-0.55],
      [-8.392,-1.269,-0.55],
      [-4.038,-1.273,-0.55],
      [-4.22,10.981,-0.55],
      [6.001,11.121,-0.55],
      [-3.838,-9.301,-0.55],
      [-4.044,-0.827,-0.55],
      [1.118,11.054,-0.55],
      [1.321,-9.23,-0.55],
      [-4.038,-1.273,3.183],
      [-8.392,-1.269,3.257],
      [-4.038,-1.273,4.367],
      [-3.838,-9.301,3.168],
      [-3.838,-9.301,4.387],
      [1.321,-9.23,6.116],
      [-8.281,-9.362,3.244],
      [-4.22,10.981,4.377],
      [-4.044,-0.827,4.367],
      [1.118,11.054,6.167],
      [6.309,-9.162,4.461],
      [6.001,11.121,4.546],
    ],
    faces: [
      [3,1,2],
      [7,4,8],
      [7,5,0],
      [1,3,6],
      [5,7,8],
      [3,0,9],
      [6,3,9],
      [0,3,7],
      [2,11,10],
      [10,3,2],
      [12,10,13],
      [13,14,12],
      [13,6,9],
      [13,15,14],
      [15,13,9],
      [16,2,1],
      [2,16,11],
      [13,1,6],
      [1,13,16],
      [18,4,7],
      [4,18,17],
      [10,7,3],
      [10,12,18],
      [7,10,18],
      [4,17,8],
      [19,8,17],
      [5,21,20],
      [20,0,5],
      [8,19,21],
      [21,5,8],
      [20,9,0],
      [9,20,15],
      [10,11,16],
      [16,13,10],
      [14,15,12],
      [18,12,15],
      [19,17,18],
      [19,18,15],
      [21,19,20],
      [15,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.001,11.111],[-4.22,10.971]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.13,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.77,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-44-amsterdam",
  name: "Zeeburgerpad 44",
  description: "De gevel aan de waterzijde is circa 10,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000219/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
