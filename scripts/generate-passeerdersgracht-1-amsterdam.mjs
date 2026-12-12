// Passeerdersgracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173803",
  origin: [120586.97,486708.92],
  groundHeight: 43.709,
  groundSamplePoints: [[-2.023,3.841],[-3.333,3.185],[-0.714,4.498],[-2.494,4.78]],
  groundNapM: 0.719,
  parts: [
  {
    vertices: [
      [4.041,-1.316,-0.55],
      [-1.183,-3.971,-0.55],
      [-4.037,1.317,-0.55],
      [1.186,3.971,-0.55],
      [-2.664,-1.225,-0.55],
      [-1.313,2.701,-0.55],
      [1.586,-2.564,-0.55],
      [0.122,-3.307,-0.55],
      [-4.037,1.317,9.665],
      [-2.664,-1.225,9.601],
      [-1.299,-0.596,11.777],
      [-1.299,-0.596,9.861],
      [0.122,-3.307,9.841],
      [0.122,-3.307,11.657],
      [1.586,-2.564,14.038],
      [-1.183,-3.971,9.901],
      [-1.313,2.701,14.096],
      [-2.468,-1.134,9.914],
      [-2.664,-1.225,9.923],
      [1.186,3.971,10.147],
      [4.041,-1.316,10.158],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [4,6,7],
      [7,1,4],
      [3,6,5],
      [5,6,4],
      [9,2,4],
      [2,9,8],
      [13,11,12],
      [11,13,10],
      [12,7,6],
      [12,14,13],
      [14,12,6],
      [12,1,7],
      [1,12,15],
      [2,8,5],
      [16,5,8],
      [11,10,17],
      [18,17,9],
      [9,4,1],
      [9,15,18],
      [15,9,1],
      [5,16,19],
      [19,3,5],
      [20,6,0],
      [6,20,14],
      [3,19,0],
      [20,0,19],
      [11,17,15],
      [15,12,11],
      [18,15,17],
      [10,16,8],
      [8,9,17],
      [10,13,14],
      [8,17,10],
      [16,10,14],
      [16,14,20],
      [20,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.201,3.948],[-4.037,1.321]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.23,0.72],[4.93,7.07,0.58],[7.79,9.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.85,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersgracht-1-amsterdam",
  name: "Passeerdersgracht 1",
  description: "De gevel aan de waterzijde is circa 5,86 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00384/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
