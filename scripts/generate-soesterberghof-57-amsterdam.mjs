// Soesterberghof 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061693",
  origin: [127294.02,478624.6],
  groundHeight: 41.599,
  groundSamplePoints: [[-0.345,-6.611],[-1.444,-6.553],[0.753,-6.67],[-0.401,-7.66]],
  groundNapM: -1.391,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.925,-5.379,-0.55],
      [-2.47,-5.145,-0.55],
      [-1.91,5.399,-0.55],
      [2.465,5.162,-0.55],
      [1.995,-3.997,-0.55],
      [-2.385,-3.536,-0.55],
      [-2.385,-3.536,11.434],
      [-2.385,-3.536,8.625],
      [1.995,-3.997,8.623],
      [1.995,-3.997,11.439],
      [-2.47,-5.145,8.461],
      [-1.91,5.399,11.423],
      [2.465,5.162,11.427],
      [1.925,-5.379,8.482],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [6,7,8],
      [8,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [10,1,0],
      [0,13,10],
      [4,8,13],
      [13,0,4],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.471,-5.146],[1.924,-5.38]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.61,0.72],[3.8,5.32,0.65],[6.33,7.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.48,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-57-amsterdam",
  name: "Soesterberghof 57",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00787/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
