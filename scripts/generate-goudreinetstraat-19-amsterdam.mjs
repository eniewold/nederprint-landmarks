// Goudreinetstraat 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012118229",
  origin: [121890.83,491530.51],
  groundHeight: 44.315,
  groundSamplePoints: [[4.822,-1.33],[5.154,-0.125],[4.489,-2.535],[5.834,-1.609]],
  groundNapM: 1.325,
  parts: [
  {
    vertices: [
      [-2.865,3.393,-0.55],
      [4.185,1.453,-0.55],
      [2.857,-3.367,-0.55],
      [-4.191,-1.427,-0.55],
      [4.185,1.453,7.154],
      [-2.865,3.393,7.101],
      [2.857,-3.367,7.16],
      [-4.191,-1.427,7.108],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.856,-3.382],[4.184,1.439]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.11,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-19-amsterdam",
  name: "Goudreinetstraat 19",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00233/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
