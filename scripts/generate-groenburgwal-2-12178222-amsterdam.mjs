// Groenburgwal 2 · pand 178222 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178222",
  origin: [121722.17,486957.71],
  groundHeight: 43.615,
  groundSamplePoints: [[4.345,-2.443],[5.026,-1.251],[3.665,-3.635],[5.257,-2.963]],
  groundNapM: 0.625,
  parts: [
  {
    vertices: [
      [-1.867,4.135,-0.55],
      [4.534,0.612,-0.55],
      [1.813,-4.158,-0.55],
      [-4.514,-0.554,-0.55],
      [4.413,0.399,-0.55],
      [2.263,-3.369,-0.55],
      [-3.02,2.093,-0.55],
      [-4.514,-0.554,10.211],
      [1.813,-4.158,9.889],
      [2.263,-3.369,11.014],
      [4.413,0.399,10.881],
      [-3.02,2.093,13.98],
      [4.534,0.612,10.558],
      [-1.867,4.135,10.781],
      [4.413,0.399,10.891],
      [1.581,-0.449,13.831],
    ],
    faces: [
      [6,4,5],
      [5,2,3],
      [4,6,0],
      [4,0,1],
      [6,5,3],
      [8,3,2],
      [3,8,7],
      [5,9,8],
      [8,2,5],
      [4,10,5],
      [9,5,10],
      [7,6,3],
      [6,7,11],
      [0,13,12],
      [12,1,0],
      [13,0,6],
      [6,11,13],
      [10,14,15],
      [1,12,4],
      [10,4,12],
      [14,10,12],
      [8,11,7],
      [11,8,9],
      [11,9,15],
      [15,9,10],
      [11,15,13],
      [12,13,14],
      [15,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.812,-4.158],[4.534,0.611]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.09,0.72],[5.17,7.41,0.58],[8.31,10.56,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.2,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenburgwal-2-12178222-amsterdam",
  name: "Groenburgwal 2 · pand 178222",
  description: "De gevel aan de waterzijde is circa 5,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03551/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
