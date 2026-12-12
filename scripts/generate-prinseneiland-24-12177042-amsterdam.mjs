// Prinseneiland 24 · pand 177042 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177042",
  origin: [120916.33,488672.85],
  groundHeight: 44.056,
  groundSamplePoints: [[0.633,-6.105],[-6.1,0.204]],
  groundNapM: 1.066,
  parts: [
  {
    vertices: [
      [-3.08,-8.119,-0.55],
      [-7.855,-3.666,-0.55],
      [3.118,8.152,-0.55],
      [7.821,3.622,-0.55],
      [-7.855,-3.666,6.773],
      [-3.08,-8.119,6.866],
      [7.821,3.622,6.765],
      [3.118,8.152,6.672],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.854,-3.669],[-3.081,-8.121]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.38,0.72],[4.57,6.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.75,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-24-12177042-amsterdam",
  name: "Prinseneiland 24 · pand 177042",
  description: "De gevel aan de waterzijde is circa 6,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000228/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
