// Willeskopstraat 105–117 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071008",
  origin: [127651.01,478635.72],
  groundHeight: 41.916,
  groundSamplePoints: [[-0.002,-7.188],[4.037,-7.187],[-4.041,-7.189],[-0.001,-8.238]],
  groundNapM: -1.074,
  parts: [
  {
    vertices: [
      [8.074,5.844,-0.55],
      [8.077,-5.847,-0.55],
      [-8.079,-5.852,-0.55],
      [-8.081,5.827,-0.55],
      [-8.079,-5.852,11.234],
      [8.077,-5.847,11.234],
      [-8.081,5.827,11.233],
      [8.074,5.844,11.233],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.08,-5.84],[8.076,-5.836]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.62,0.72],[3.81,5.38,0.65],[6.39,7.97,0.65],[8.98,10.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.19,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "willeskopstraat-105117-amsterdam",
  name: "Willeskopstraat 105–117",
  description: "De gevel aan de waterzijde is circa 16,16 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/20/TMX7316010203-000850/pano_0000_001481/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
