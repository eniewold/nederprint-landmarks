// IJburglaan 664 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120580",
  origin: [128032.28,485525.93],
  groundHeight: 46.277,
  groundSamplePoints: [[-4.177,-4.786],[-6.261,-2.954],[-2.092,-6.618],[-4.87,-5.575]],
  groundNapM: 3.287,
  parts: [
  {
    vertices: [
      [-7.454,-0.111,-0.55],
      [-0.893,7.442,-0.55],
      [7.445,0.114,-0.55],
      [0.885,-7.439,-0.55],
      [-4.995,2.719,-0.55],
      [-3.25,-3.806,-0.55],
      [-0.893,7.442,12.641],
      [-4.995,2.719,9.59],
      [-4.995,2.719,12.579],
      [-3.833,1.995,9.59],
      [-3.833,1.995,12.568],
      [-7.454,-0.111,9.619],
      [7.445,0.114,12.537],
      [0.885,-7.439,12.437],
      [-1.083,-1.831,12.515],
      [-1.083,-1.831,9.603],
      [-3.25,-3.806,9.625],
      [-3.25,-3.806,12.489],
    ],
    faces: [
      [4,1,2],
      [2,3,5],
      [5,0,4],
      [4,2,5],
      [7,1,4],
      [7,8,6],
      [1,7,6],
      [10,7,9],
      [7,10,8],
      [7,4,0],
      [0,11,7],
      [1,6,12],
      [12,2,1],
      [2,12,13],
      [13,3,2],
      [16,17,15],
      [14,15,17],
      [14,9,15],
      [9,14,10],
      [11,0,5],
      [5,16,11],
      [16,5,3],
      [16,13,17],
      [13,16,3],
      [9,7,11],
      [16,15,9],
      [9,11,16],
      [6,8,10],
      [13,12,14],
      [14,17,13],
      [6,10,14],
      [6,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.455,-0.108],[0.884,-7.436]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.98,0.72],[4.17,6.05,0.65],[7.06,8.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.58,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-664-amsterdam",
  name: "IJburglaan 664",
  description: "De gevel aan de waterzijde is circa 11,1 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/13/TMX7316010203-000363/pano_0000_001810/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
