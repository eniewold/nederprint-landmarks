// Johan Broedeletstraat 29–31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012115883",
  origin: [117328.03,487483.9],
  groundHeight: 42.763,
  groundSamplePoints: [[-2.147,-8.172],[2.139,8.177]],
  groundNapM: -0.227,
  parts: [
  {
    vertices: [
      [-6.584,-5.605,-0.55],
      [-6.504,-5.31,-0.55],
      [-6.562,-5.295,-0.55],
      [-3.045,8.148,-0.55],
      [6.64,5.615,-0.55],
      [3.029,-8.12,-0.55],
      [3.029,-8.12,7.477],
      [6.64,5.615,7.505],
      [-3.045,8.148,7.477],
      [-6.562,-5.295,7.45],
      [-6.504,-5.31,7.45],
      [-6.584,-5.605,7.45],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [9,2,1],
      [1,10,9],
      [11,0,5],
      [5,6,11],
      [3,8,4],
      [7,4,8],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.046,8.138],[-6.64,-5.601]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.43,0.72],[4.62,6.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.42,
    sill: false,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-broedeletstraat-2931-amsterdam",
  name: "Johan Broedeletstraat 29–31",
  description: "De gevel aan de waterzijde is circa 14,2 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000908/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
