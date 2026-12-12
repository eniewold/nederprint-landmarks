// Staalstraat 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178624",
  origin: [121721.12,486817.96],
  groundHeight: 44.501,
  groundSamplePoints: [[-0.887,-3.341],[-3.464,-3.041],[1.689,-3.64],[-1.009,-4.383]],
  groundNapM: 1.511,
  parts: [
  {
    vertices: [
      [4.424,-2.612,-0.55],
      [-5.884,-1.413,-0.55],
      [-4.371,2.943,-0.55],
      [1.292,2.285,-0.55],
      [5.334,0.341,-0.55],
      [5.441,0.268,-0.55],
      [5.987,-0.389,-0.55],
      [6.138,-1.189,-0.55],
      [5.849,-1.951,-0.55],
      [5.234,-2.461,-0.55],
      [-5.884,-1.413,15.094],
      [4.424,-2.612,14.857],
      [1.292,2.285,15.028],
      [-4.371,2.943,15.159],
      [5.334,0.341,14.903],
      [5.234,-2.461,14.843],
      [5.849,-1.951,14.842],
      [6.138,-1.189,14.853],
      [5.987,-0.389,14.874],
      [5.441,0.268,14.899],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [9,6,8],
      [6,7,8],
      [5,0,4],
      [1,3,0],
      [0,6,9],
      [6,0,5],
      [11,1,0],
      [1,11,10],
      [2,13,12],
      [12,3,2],
      [10,2,1],
      [2,10,13],
      [3,12,14],
      [14,4,3],
      [15,0,9],
      [0,15,11],
      [16,9,8],
      [9,16,15],
      [7,17,16],
      [16,8,7],
      [6,18,17],
      [17,7,6],
      [4,14,19],
      [19,5,4],
      [5,19,18],
      [18,6,5],
      [16,17,18],
      [11,15,18],
      [13,10,12],
      [14,12,11],
      [18,19,11],
      [16,18,15],
      [11,12,10],
      [14,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.885,-1.4],[5.848,-1.938]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.8,3.08,0.72],[4.28,6.07,0.65],[7.08,8.88,0.65],[9.89,11.69,0.65],[12.7,14.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.86,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "staalstraat-21-amsterdam",
  name: "Staalstraat 21",
  description: "De gevel aan de waterzijde is circa 11,75 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03728/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
