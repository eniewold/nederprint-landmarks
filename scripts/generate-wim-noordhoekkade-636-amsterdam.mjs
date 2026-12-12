// Wim Noordhoekkade 636 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244099",
  origin: [129516.89,484529.89],
  groundHeight: 45.531,
  groundSamplePoints: [[5.91,3.468],[5.226,4.631],[6.593,2.304],[6.815,3.999]],
  groundNapM: 2.541,
  parts: [
  {
    vertices: [
      [3.379,5.112,-0.55],
      [6.112,0.459,-0.55],
      [-3.372,-5.115,-0.55],
      [-6.107,-0.461,-0.55],
      [2.796,-1.491,-0.55],
      [0.127,3.201,-0.55],
      [6.112,0.459,9.076],
      [3.379,5.112,9.119],
      [0.127,3.201,9.132],
      [0.127,3.201,12.1],
      [-6.107,-0.461,12.031],
      [2.796,-1.491,12.071],
      [2.796,-1.491,9.09],
      [-3.372,-5.115,12.003],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [5,8,7],
      [7,0,5],
      [3,10,8],
      [8,5,3],
      [9,8,10],
      [8,9,11],
      [11,12,8],
      [6,4,1],
      [4,6,12],
      [13,3,2],
      [3,13,10],
      [12,2,4],
      [12,11,13],
      [2,12,13],
      [7,8,6],
      [12,6,8],
      [9,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.112,0.457],[3.379,5.111]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.69,0.65],[6.7,8.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.05,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-636-amsterdam",
  name: "Wim Noordhoekkade 636",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02518/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
