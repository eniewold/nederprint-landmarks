// Ad Windighof 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244741",
  origin: [128623.31,485513.03],
  groundHeight: 43.054,
  groundSamplePoints: [[-5.597,-6.371],[-6.836,-5.285],[-4.358,-7.458]],
  groundNapM: 0.064,
  parts: [
  {
    vertices: [
      [2.231,7.517,-0.55],
      [7.188,3.17,-0.55],
      [-2.229,-7.533,-0.55],
      [-7.185,-3.186,-0.55],
      [-2.432,-7.356,-0.55],
      [-6.946,-2.916,-0.55],
      [-6.946,-2.916,8.027],
      [-6.946,-2.916,7.833],
      [-6.805,-3.061,7.834],
      [-6.805,-3.061,10.971],
      [7.188,3.17,8.14],
      [2.231,7.517,8.217],
      [-2.229,-7.533,7.95],
      [-7.185,-3.186,7.835],
      [-2.432,-7.356,7.856],
      [-5.561,-1.636,10.969],
      [-5.561,-1.636,7.823],
      [-2.01,-6.89,7.853],
      [-2.01,-6.89,10.941],
      [-2.432,-7.356,8.006],
    ],
    faces: [
      [4,1,2],
      [5,4,3],
      [1,5,0],
      [1,4,5],
      [9,7,8],
      [7,9,6],
      [0,11,10],
      [10,1,0],
      [1,10,2],
      [12,2,10],
      [7,5,3],
      [3,13,7],
      [7,0,5],
      [7,6,11],
      [0,7,11],
      [13,3,4],
      [4,14,13],
      [15,16,17],
      [17,18,15],
      [16,15,8],
      [9,8,15],
      [18,17,14],
      [14,19,18],
      [14,4,2],
      [14,12,19],
      [12,14,2],
      [8,7,13],
      [17,16,8],
      [13,14,8],
      [17,8,14],
      [6,9,15],
      [19,12,18],
      [11,6,15],
      [10,18,12],
      [11,15,10],
      [18,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.184,-3.183],[-2.229,-7.53]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.62,0.72],[4.81,7.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.8,
    sill: false,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-9-amsterdam",
  name: "Ad Windighof 9",
  description: "De gevel aan de waterzijde is circa 6,59 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000590/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
