// Stettineiland 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247632",
  origin: [120383.85,489673.91],
  groundHeight: 42.743,
  groundSamplePoints: [[3.231,2.694],[-3.226,-2.697]],
  groundNapM: -0.247,
  parts: [
  {
    vertices: [
      [-5.874,2.591,-0.55],
      [-1.493,6.255,-0.55],
      [5.879,-2.59,-0.55],
      [1.496,-6.251,-0.55],
      [3.987,-0.319,-0.55],
      [-0.541,-3.807,-0.55],
      [-3.363,-0.421,-0.55],
      [1.028,3.231,-0.55],
      [-5.874,2.591,11.205],
      [-3.363,-0.421,14.768],
      [-0.541,-3.807,10.812],
      [-0.541,-3.807,8.176],
      [3.987,-0.319,7.927],
      [3.987,-0.319,10.612],
      [1.496,-6.251,8.039],
      [-1.493,6.255,11.182],
      [1.028,3.231,14.76],
      [5.879,-2.59,7.8],
    ],
    faces: [
      [7,0,1],
      [5,7,4],
      [4,2,3],
      [7,5,6],
      [0,7,6],
      [5,4,3],
      [8,0,6],
      [6,9,8],
      [13,11,12],
      [11,13,10],
      [14,5,3],
      [5,14,11],
      [0,8,15],
      [15,1,0],
      [1,15,7],
      [16,7,15],
      [17,3,2],
      [3,17,14],
      [4,12,17],
      [17,2,4],
      [11,6,5],
      [11,10,9],
      [6,11,9],
      [7,16,12],
      [12,4,7],
      [13,12,16],
      [8,9,16],
      [16,15,8],
      [11,14,12],
      [17,12,14],
      [9,10,16],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.492,6.253],[-5.873,2.589]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.6,0.65],[6.61,8.3,0.65],[9.31,10.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.63,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-35-amsterdam",
  name: "Stettineiland 35",
  description: "De gevel aan de waterzijde is circa 5,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-16_06-25-31_02745/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
