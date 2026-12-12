// Amsterdam Rijnkanaalkade 1 · pand 252471 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252471",
  origin: [125501.77,486732.51],
  groundHeight: 44.1,
  groundSamplePoints: [[0.028,-6.275],[1.423,-6.282],[-1.367,-6.269],[0.023,-7.326]],
  groundNapM: 1.11,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.765,-3.801,-0.55],
      [-2.576,-3.494,-0.55],
      [-2.596,4.906,-0.55],
      [2.761,4.943,-0.55],
      [2.826,-4.934,-0.55],
      [-2.755,-4.908,-0.55],
      [-2.581,-1.469,-0.55],
      [2.806,-1.984,-0.55],
      [-2.755,-4.908,9.522],
      [2.826,-4.934,9.481],
      [2.806,-1.984,9.506],
      [2.761,4.943,12.526],
      [-2.596,4.906,12.728],
      [-2.765,-3.801,9.531],
      [2.806,-1.984,12.602],
      [-2.581,-1.469,9.55],
      [-2.581,-1.469,12.799],
      [-2.128,-1.415,9.547],
      [-2.128,-1.415,12.781],
      [-2.576,-3.494,9.533],
    ],
    faces: [
      [3,6,2],
      [6,3,7],
      [1,4,5],
      [5,0,1],
      [6,7,1],
      [4,1,7],
      [9,5,4],
      [5,9,8],
      [7,10,9],
      [9,4,7],
      [2,12,11],
      [11,3,2],
      [8,0,5],
      [0,8,13],
      [3,11,10],
      [10,7,3],
      [14,10,11],
      [15,2,6],
      [15,16,12],
      [2,15,12],
      [18,15,17],
      [15,18,16],
      [14,17,10],
      [17,14,18],
      [19,6,1],
      [6,19,15],
      [13,1,0],
      [1,13,19],
      [12,16,18],
      [14,11,18],
      [12,18,11],
      [17,15,19],
      [9,10,19],
      [13,8,19],
      [17,19,10],
      [9,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.756,-4.912],[2.825,-4.939]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.94,0.72],[4.13,5.97,0.65],[6.98,8.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.45,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "amsterdam-rijnkanaalkade-1-12252471-amsterdam",
  name: "Amsterdam Rijnkanaalkade 1 · pand 252471",
  description: "De gevel aan de waterzijde is circa 5,58 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/28/TMX7316010203-002900/pano_0000_000301/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
