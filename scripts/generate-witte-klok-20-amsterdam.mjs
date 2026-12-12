// Witte Klok 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062453",
  origin: [115182.63,485994.82],
  groundHeight: 42.312,
  groundSamplePoints: [[1.454,-4.481],[-0.095,-4.979],[3.003,-3.983],[1.775,-5.48]],
  groundNapM: -0.678,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.146,3.986,-0.55],
      [4.139,-2.194,-0.55],
      [-2.058,-4.184,-0.55],
      [-4.158,2.192,-0.55],
      [1.884,4.133,-0.55],
      [1.952,3.925,-0.55],
      [3.109,1.0,-0.55],
      [-3.11,-0.989,-0.55],
      [-2.058,-4.184,2.806],
      [4.139,-2.194,2.82],
      [3.109,1.0,5.075],
      [-3.11,-0.989,5.068],
      [-4.158,2.192,2.785],
      [1.884,4.133,2.786],
      [1.952,3.925,2.935],
      [2.146,3.986,2.936],
    ],
    faces: [
      [2,6,1],
      [6,2,7],
      [5,3,4],
      [6,5,0],
      [3,5,7],
      [6,7,5],
      [8,2,1],
      [1,9,8],
      [6,10,9],
      [9,1,6],
      [8,7,2],
      [7,8,11],
      [12,3,7],
      [7,11,12],
      [3,12,4],
      [13,4,12],
      [4,13,5],
      [14,5,13],
      [5,14,0],
      [15,0,14],
      [0,15,6],
      [10,6,15],
      [8,9,10],
      [10,11,8],
      [12,11,14],
      [14,13,12],
      [10,15,14],
      [10,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.057,-4.191],[4.139,-2.2]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-20-amsterdam",
  name: "Witte Klok 20",
  description: "De gevel aan de waterzijde is circa 6,51 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000391/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
