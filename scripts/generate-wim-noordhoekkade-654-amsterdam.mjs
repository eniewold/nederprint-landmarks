// Wim Noordhoekkade 654 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244116",
  origin: [129542.33,484486.55],
  groundHeight: 45.512,
  groundSamplePoints: [[5.9,3.463],[5.217,4.627],[6.584,2.3],[6.806,3.995]],
  groundNapM: 2.522,
  parts: [
  {
    vertices: [
      [3.37,5.106,-0.55],
      [6.105,0.453,-0.55],
      [-3.37,-5.111,-0.55],
      [-6.104,-0.454,-0.55],
      [0.826,3.613,-0.55],
      [3.577,-1.032,-0.55],
      [3.37,5.106,9.151],
      [0.826,3.613,9.134],
      [3.577,-1.032,12.198],
      [3.577,-1.032,9.116],
      [0.826,3.613,12.206],
      [6.105,0.453,9.133],
      [-6.104,-0.454,12.06],
      [-3.37,-5.111,12.053],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [4,7,0],
      [6,0,7],
      [7,10,8],
      [8,9,7],
      [0,6,11],
      [11,1,0],
      [9,5,1],
      [1,11,9],
      [3,12,7],
      [7,4,3],
      [10,7,12],
      [13,3,2],
      [3,13,12],
      [9,2,5],
      [9,8,13],
      [2,9,13],
      [6,7,9],
      [9,11,6],
      [10,12,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.104,0.452],[3.369,5.106]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.73,0.65],[6.74,8.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.1,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-654-amsterdam",
  name: "Wim Noordhoekkade 654",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02508/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
