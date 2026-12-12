// Singel 297 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171301",
  origin: [121048.76,487105.47],
  groundHeight: 43.815,
  groundSamplePoints: [[-8.144,0.678],[-7.971,2.233],[-8.316,-0.877],[-9.187,0.794]],
  groundNapM: 0.825,
  parts: [
  {
    vertices: [
      [7.138,2.504,-0.55],
      [6.627,-3.524,-0.55],
      [-7.147,-2.565,-0.55],
      [-6.457,3.655,-0.55],
      [5.766,-3.465,-0.55],
      [-6.106,-2.638,-0.55],
      [-7.147,-2.565,17.867],
      [-6.106,-2.638,14.212],
      [-6.106,-2.638,17.846],
      [-6.069,-1.864,15.635],
      [-6.069,-1.864,17.878],
      [5.766,-3.465,13.976],
      [7.138,2.504,17.833],
      [-6.457,3.655,18.121],
      [5.766,-3.465,17.601],
      [6.627,-3.524,17.584],
      [5.787,-2.274,17.652],
      [5.787,-2.274,16.163],
    ],
    faces: [
      [0,1,4],
      [3,5,2],
      [4,3,0],
      [3,4,5],
      [7,2,5],
      [7,8,6],
      [2,7,6],
      [9,10,8],
      [8,7,9],
      [11,5,4],
      [5,11,7],
      [3,13,12],
      [12,0,3],
      [11,4,1],
      [11,15,14],
      [15,11,1],
      [6,3,2],
      [3,6,13],
      [0,12,15],
      [15,1,0],
      [14,17,11],
      [17,14,16],
      [10,9,17],
      [17,16,10],
      [11,9,7],
      [9,11,17],
      [6,8,10],
      [14,15,16],
      [13,6,10],
      [12,16,15],
      [13,10,16],
      [16,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.457,3.639],[-7.147,-2.581]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.85,0.65],[6.86,8.69,0.65],[9.7,11.54,0.65],[12.55,14.38,0.65],[15.39,17.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.87,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-297-amsterdam",
  name: "Singel 297",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01420/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
