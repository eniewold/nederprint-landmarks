// Willem Parelstraat 362–370 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252837",
  origin: [123697.08,487066.56],
  groundHeight: 43.894,
  groundSamplePoints: [[5.952,0.012],[-0.068,-5.945]],
  groundNapM: 0.904,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [3.828,-7.944,-0.55],
      [-7.928,3.866,-0.55],
      [-3.831,7.954,-0.55],
      [7.935,-3.901,-0.55],
      [3.828,-7.944,14.13],
      [7.935,-3.901,14.107],
      [-3.831,7.954,14.114],
      [-7.928,3.866,14.138],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.828,-7.945],[7.935,-3.903]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.48,0.65],[6.49,8.13,0.65],[9.14,10.78,0.65],[11.79,13.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.07,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "willem-parelstraat-362370-amsterdam",
  name: "Willem Parelstraat 362–370",
  description: "De gevel aan de waterzijde is circa 5,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002049/pano_0000_000647/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
