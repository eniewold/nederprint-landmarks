// Marnixkade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173743",
  origin: [120583.67,488506.87],
  groundHeight: 43.391,
  groundSamplePoints: [[-7.432,2.953],[-6.892,4.293],[-7.972,1.614],[-8.406,3.346]],
  groundNapM: 0.401,
  parts: [
  {
    vertices: [
      [-5.101,5.127,-0.55],
      [7.231,0.236,-0.55],
      [5.122,-5.133,-0.55],
      [-7.26,-0.23,-0.55],
      [-6.632,1.329,-0.55],
      [-3.619,4.54,-0.55],
      [-1.763,3.803,-0.55],
      [3.753,1.616,-0.55],
      [1.569,-3.726,-0.55],
      [-3.961,-1.536,-0.55],
      [3.753,1.616,17.577],
      [-1.763,3.803,17.526],
      [7.231,0.236,12.243],
      [5.122,-5.133,12.074],
      [1.569,-3.726,17.522],
      [-3.961,-1.536,17.471],
      [-6.632,1.329,13.56],
      [-7.26,-0.23,13.557],
      [-3.619,4.54,15.325],
      [-5.101,5.127,15.323],
    ],
    faces: [
      [4,0,5],
      [2,7,1],
      [7,2,8],
      [9,3,4],
      [4,5,6],
      [7,8,6],
      [6,9,4],
      [9,6,8],
      [6,11,7],
      [10,7,11],
      [7,10,12],
      [12,1,7],
      [1,12,13],
      [13,2,1],
      [13,8,2],
      [8,13,14],
      [15,9,8],
      [8,14,15],
      [17,4,3],
      [4,17,16],
      [17,3,9],
      [9,15,17],
      [5,18,6],
      [11,6,18],
      [0,19,5],
      [18,5,19],
      [16,0,4],
      [0,16,19],
      [13,12,14],
      [10,14,12],
      [14,10,11],
      [11,15,14],
      [15,16,17],
      [16,15,11],
      [16,11,18],
      [16,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.1,5.127],[-7.26,-0.23]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.88,0.72],[4.96,7.19,0.58],[8.09,10.33,0.58],[11.23,13.46,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.1,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-7-amsterdam",
  name: "Marnixkade 7",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02223/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
