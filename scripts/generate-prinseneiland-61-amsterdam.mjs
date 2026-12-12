// Prinseneiland 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177317",
  origin: [120931.53,488839.33],
  groundHeight: 44.302,
  groundSamplePoints: [[-4.585,0.273],[-4.665,-0.635],[-4.506,1.18],[-5.631,0.365]],
  groundNapM: 1.312,
  parts: [
  {
    vertices: [
      [-3.081,1.972,-0.55],
      [3.309,1.701,-0.55],
      [3.128,-1.988,-0.55],
      [-3.399,-1.657,-0.55],
      [3.309,1.701,9.563],
      [-3.081,1.972,9.61],
      [3.128,-1.988,9.476],
      [-3.399,-1.657,9.525],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.081,1.969],[-3.4,-1.66]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.23,0.72],[3.9,5.76,0.65],[7.01,8.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.5,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-61-amsterdam",
  name: "Prinseneiland 61",
  description: "De gevel aan de waterzijde is circa 3,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00685/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
