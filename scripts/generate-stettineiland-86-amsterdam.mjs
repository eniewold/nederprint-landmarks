// Stettineiland 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249607",
  origin: [120512.02,489752.79],
  groundHeight: 42.685,
  groundSamplePoints: [[3.227,2.694],[-3.221,-2.688]],
  groundNapM: -0.305,
  parts: [
  {
    vertices: [
      [5.742,-2.413,-0.55],
      [1.365,-6.062,-0.55],
      [-5.736,2.426,-0.55],
      [-1.359,6.076,-0.55],
      [0.488,3.867,-0.55],
      [-4.101,0.472,-0.55],
      [-1.217,-2.976,-0.55],
      [3.163,0.669,-0.55],
      [0.488,3.867,9.971],
      [0.488,3.867,7.927],
      [-4.101,0.472,8.031],
      [-4.101,0.472,9.744],
      [-1.359,6.076,7.986],
      [-5.736,2.426,8.083],
      [1.365,-6.062,10.082],
      [5.742,-2.413,10.022],
      [3.163,0.669,13.66],
      [-1.217,-2.976,13.723],
    ],
    faces: [
      [5,2,3],
      [7,0,1],
      [4,6,5],
      [5,3,4],
      [6,7,1],
      [7,6,4],
      [10,11,9],
      [8,9,11],
      [3,12,9],
      [9,4,3],
      [10,2,5],
      [2,10,13],
      [2,13,12],
      [12,3,2],
      [15,1,0],
      [1,15,14],
      [9,8,16],
      [7,4,9],
      [9,16,7],
      [10,5,6],
      [10,17,11],
      [17,10,6],
      [14,6,1],
      [6,14,17],
      [7,16,15],
      [15,0,7],
      [10,9,12],
      [12,13,10],
      [16,8,17],
      [11,17,8],
      [17,14,16],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.365,-6.066],[5.742,-2.417]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.64,0.65],[7.65,9.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.47,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-86-amsterdam",
  name: "Stettineiland 86",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001514/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
