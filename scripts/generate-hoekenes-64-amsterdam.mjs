// Hoekenes 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142674",
  origin: [115116.86,485288.04],
  groundHeight: 42.359,
  groundSamplePoints: [[-6.59,-4.163],[-6.432,-4.64],[-6.747,-3.686],[-7.587,-4.492]],
  groundNapM: -0.631,
  parts: [
  {
    vertices: [
      [-4.963,1.677,-0.55],
      [3.745,4.519,-0.55],
      [3.773,4.421,-0.55],
      [4.11,4.53,-0.55],
      [4.915,2.023,-0.55],
      [4.438,1.87,-0.55],
      [5.471,-1.347,-0.55],
      [-3.971,-4.377,-0.55],
      [-4.217,-0.921,-0.55],
      [-4.133,-0.889,-0.55],
      [3.745,4.519,5.77],
      [-4.963,1.677,5.85],
      [3.773,4.421,5.77],
      [4.438,1.87,5.771],
      [4.915,2.023,5.766],
      [5.471,-1.347,5.77],
      [-4.133,-0.889,5.849],
      [4.11,4.53,5.767],
      [-4.217,-0.921,5.85],
      [-3.971,-4.377,5.857],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [9,6,7],
      [7,8,9],
      [5,0,2],
      [2,4,5],
      [6,9,5],
      [0,5,9],
      [0,11,10],
      [10,1,0],
      [1,10,12],
      [12,2,1],
      [14,5,4],
      [5,14,13],
      [5,13,15],
      [15,6,5],
      [16,0,9],
      [0,16,11],
      [3,17,14],
      [14,4,3],
      [2,12,17],
      [17,3,2],
      [8,18,16],
      [16,9,8],
      [18,8,7],
      [7,19,18],
      [15,7,6],
      [7,15,19],
      [16,18,19],
      [10,11,12],
      [14,17,12],
      [19,15,16],
      [16,13,11],
      [13,14,12],
      [13,16,15],
      [13,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.963,1.689],[-4.132,-0.877]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.63,0.72],[3.82,5.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-64-amsterdam",
  name: "Hoekenes 64",
  description: "De gevel aan de waterzijde is circa 2,7 m breed. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000299/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
