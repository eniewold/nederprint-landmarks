// Bloemgracht 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170208",
  origin: [120536.44,487535.67],
  groundHeight: 43.831,
  groundSamplePoints: [[-1.915,5.222],[-2.956,4.844],[-0.874,5.599],[-2.273,6.209]],
  groundNapM: 0.841,
  parts: [
  {
    vertices: [
      [3.536,-3.191,-0.55],
      [-0.623,-4.721,-0.55],
      [-3.533,3.188,-0.55],
      [0.631,4.699,-0.55],
      [-1.363,3.975,-0.55],
      [1.578,-3.912,-0.55],
      [0.631,4.699,9.936],
      [-1.363,3.975,13.299],
      [-3.533,3.188,9.898],
      [-0.623,-4.721,9.905],
      [3.536,-3.191,10.053],
      [1.578,-3.912,13.359],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,10],
      [11,10,7],
      [8,11,7],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.628,4.708],[-3.537,3.197]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.55,6.82,0.65],[7.83,10.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.73,
    sill: false,
    ledge: 3.88,
    top: {"center":2.22,"width":3.35,"peak":15.37,"eave":10.58,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-55-amsterdam",
  name: "Bloemgracht 55",
  description: "De gevel aan de waterzijde is circa 4,43 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00685/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
