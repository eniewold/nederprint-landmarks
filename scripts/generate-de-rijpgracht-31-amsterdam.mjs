// De Rijpgracht 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151258",
  origin: [119185.8,487819.07],
  groundHeight: 43.357,
  groundSamplePoints: [[-1.393,6.507],[0.117,6.839],[-2.903,6.174],[-1.618,7.532]],
  groundNapM: 0.367,
  parts: [
  {
    vertices: [
      [-1.856,-5.8,-0.55],
      [-2.041,-5.698,-0.55],
      [-4.123,4.515,-0.55],
      [1.917,5.844,-0.55],
      [4.185,-4.471,-0.55],
      [-2.856,-1.699,-0.55],
      [3.33,-0.585,-0.55],
      [2.549,2.965,-0.55],
      [-3.532,1.613,-0.55],
      [4.185,-4.471,12.334],
      [3.33,-0.585,12.429],
      [-1.856,-5.8,12.309],
      [-3.532,1.613,16.965],
      [-2.856,-1.699,12.41],
      [-2.856,-1.699,14.63],
      [-4.123,4.515,13.156],
      [3.33,-0.585,14.453],
      [-2.041,-5.698,12.312],
      [1.917,5.844,13.173],
      [2.549,2.965,16.964],
    ],
    faces: [
      [6,4,0],
      [0,1,5],
      [7,8,2],
      [2,3,7],
      [5,6,0],
      [7,5,8],
      [5,7,6],
      [6,10,9],
      [9,4,6],
      [11,0,4],
      [4,9,11],
      [13,8,5],
      [13,14,12],
      [8,13,12],
      [15,2,8],
      [8,12,15],
      [16,13,10],
      [13,16,14],
      [17,5,1],
      [5,17,13],
      [2,15,3],
      [18,3,15],
      [11,1,0],
      [1,11,17],
      [3,18,7],
      [19,7,18],
      [7,19,10],
      [10,6,7],
      [16,10,19],
      [10,13,11],
      [11,9,10],
      [17,11,13],
      [15,12,18],
      [19,18,12],
      [12,14,19],
      [16,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.917,5.852],[-4.123,4.524]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.45,6.68,0.65],[7.69,9.91,0.65],[10.92,13.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.79,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-31-amsterdam",
  name: "De Rijpgracht 31",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00747/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
