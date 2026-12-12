// Ruysdaelkade 149 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152862",
  origin: [120939.93,485197.79],
  groundHeight: 43.637,
  groundSamplePoints: [[-8.903,-1.235],[-8.86,-0.123],[-8.947,-2.347],[-9.953,-1.194]],
  groundNapM: 0.647,
  parts: [
  {
    vertices: [
      [6.513,4.863,-0.55],
      [7.933,-1.037,-0.55],
      [-3.051,-3.775,-0.55],
      [-6.301,-4.615,-0.55],
      [-7.642,-3.525,-0.55],
      [-7.469,0.921,-0.55],
      [5.726,4.693,-0.55],
      [2.637,-2.358,-0.55],
      [-7.243,-3.851,-0.55],
      [-7.243,-3.851,14.145],
      [-6.301,-4.615,14.124],
      [-7.642,-3.525,16.033],
      [-7.243,-3.851,16.028],
      [1.978,-1.619,14.235],
      [1.978,-1.619,16.084],
      [5.726,4.693,16.206],
      [-7.469,0.921,16.116],
      [6.513,4.863,16.211],
      [2.637,-2.358,16.071],
      [2.637,-2.358,14.215],
      [7.933,-1.037,16.104],
      [-3.051,-3.775,14.158],
    ],
    faces: [
      [2,3,8],
      [8,4,5],
      [1,6,0],
      [6,1,7],
      [5,2,8],
      [7,5,6],
      [5,7,2],
      [10,8,3],
      [8,10,9],
      [9,4,8],
      [9,12,11],
      [4,9,11],
      [12,9,13],
      [13,14,12],
      [5,16,6],
      [15,6,16],
      [6,15,0],
      [17,0,15],
      [11,5,4],
      [5,11,16],
      [19,7,1],
      [19,20,18],
      [20,19,1],
      [0,17,20],
      [20,1,0],
      [10,3,2],
      [2,21,10],
      [18,13,19],
      [13,18,14],
      [21,2,7],
      [7,19,21],
      [11,12,16],
      [15,16,14],
      [20,17,15],
      [14,18,20],
      [14,16,12],
      [14,20,15],
      [9,10,21],
      [19,13,21],
      [9,21,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.468,0.936],[-7.641,-3.511]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.6,0.58],[7.5,9.52,0.58],[10.42,12.45,0.58],[13.35,15.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.01,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-149-amsterdam",
  name: "Ruysdaelkade 149",
  description: "De gevel aan de waterzijde is circa 4,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00455/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
