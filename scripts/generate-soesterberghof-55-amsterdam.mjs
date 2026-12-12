// Soesterberghof 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100505",
  origin: [127302.75,478624.15],
  groundHeight: 41.637,
  groundSamplePoints: [[-0.368,-6.624],[0.711,-6.681],[-1.447,-6.566],[-0.424,-7.672]],
  groundNapM: -1.353,
  parts: [
  {
    vertices: [
      [-1.891,5.374,-0.55],
      [2.48,5.135,-0.55],
      [1.862,-5.391,-0.55],
      [-2.453,-5.162,-0.55],
      [2.48,5.135,11.382],
      [-1.891,5.374,11.381],
      [1.862,-5.391,11.368],
      [-2.453,-5.162,11.367],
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
    line: [[-2.454,-5.161],[1.861,-5.39]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.65,0.72],[3.84,5.45,0.65],[6.46,8.07,0.65],[9.08,10.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.33,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-55-amsterdam",
  name: "Soesterberghof 55",
  description: "De gevel aan de waterzijde is circa 4,32 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_14-51-47_00036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
