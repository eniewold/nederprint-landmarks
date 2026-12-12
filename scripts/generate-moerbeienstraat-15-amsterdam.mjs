// Moerbeienstraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096824",
  origin: [121857.18,491409.02],
  groundHeight: 44.262,
  groundSamplePoints: [[4.819,-1.334],[4.487,-2.539],[5.152,-0.129],[5.832,-1.613]],
  groundNapM: 1.272,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.854,-3.371,-0.55],
      [-4.181,-1.428,-0.55],
      [-2.851,3.392,-0.55],
      [4.184,1.449,-0.55],
      [-4.181,-1.428,7.164],
      [2.854,-3.371,7.184],
      [4.184,1.449,7.216],
      [-2.851,3.392,7.196],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[2.853,-3.385],[4.183,1.435]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.3,0.72],[4.49,6.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.15,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-15-amsterdam",
  name: "Moerbeienstraat 15",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000316/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
