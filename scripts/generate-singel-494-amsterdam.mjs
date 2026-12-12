// Singel 494 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175029",
  origin: [121142.21,486667.25],
  groundHeight: 43.539,
  groundSamplePoints: [[3.526,7.613],[4.666,7.326],[2.386,7.899],[3.782,8.631]],
  groundNapM: 0.549,
  parts: [
  {
    vertices: [
      [0.919,6.883,-0.55],
      [5.478,5.736,-0.55],
      [-0.922,-6.877,-0.55],
      [-5.469,-5.709,-0.55],
      [-3.313,-1.458,-0.55],
      [0.866,-3.353,-0.55],
      [-0.922,-6.877,6.962],
      [-0.028,-5.114,-0.55],
      [0.919,6.883,13.587],
      [-3.313,-1.458,6.933],
      [-3.313,-1.458,13.694],
      [-5.469,-5.709,6.897],
      [5.478,5.736,13.388],
      [-0.028,-5.114,6.977],
      [-1.221,-2.406,6.963],
      [-1.221,-2.406,8.99],
      [-1.221,-2.406,13.599],
      [-1.666,-3.878,6.954],
      [-1.666,-3.878,7.404],
      [-1.475,-4.444,6.957],
      [0.866,-3.353,9.036],
      [0.866,-3.353,13.505],
    ],
    faces: [
      [7,2,3],
      [5,4,0],
      [0,1,5],
      [4,7,3],
      [7,4,5],
      [9,0,4],
      [9,10,8],
      [0,9,8],
      [11,4,3],
      [4,11,9],
      [0,8,12],
      [12,1,0],
      [11,3,2],
      [2,6,11],
      [7,13,6],
      [6,2,7],
      [15,9,14],
      [15,16,10],
      [9,15,10],
      [18,14,17],
      [14,18,15],
      [18,17,19],
      [21,15,20],
      [15,21,16],
      [1,12,20],
      [20,5,1],
      [21,20,12],
      [5,20,13],
      [13,7,5],
      [6,13,19],
      [9,11,17],
      [17,14,9],
      [6,19,11],
      [17,11,19],
      [8,10,16],
      [21,12,8],
      [8,16,21],
      [18,19,20],
      [20,15,18],
      [13,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.476,5.73],[0.917,6.877]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.65,0.72],[4.73,6.8,0.58],[7.7,9.78,0.58],[10.68,12.75,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.39,
    sill: true,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-494-amsterdam",
  name: "Singel 494",
  description: "De gevel aan de waterzijde is circa 4,7 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01525/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
