// Moerbeienstraat 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083043",
  origin: [121862.5,491428.29],
  groundHeight: 44.277,
  groundSamplePoints: [[4.822,-1.325],[4.489,-2.53],[5.155,-0.12],[5.834,-1.605]],
  groundNapM: 1.287,
  parts: [
  {
    vertices: [
      [-2.848,3.399,-0.55],
      [4.187,1.458,-0.55],
      [2.855,-3.361,-0.55],
      [-4.179,-1.42,-0.55],
      [4.187,1.458,7.194],
      [-2.848,3.399,7.155],
      [2.855,-3.361,7.192],
      [-4.179,-1.42,7.153],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.855,-3.376],[4.186,1.444]],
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
  slug: "moerbeienstraat-19-amsterdam",
  name: "Moerbeienstraat 19",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00128/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
