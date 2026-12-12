// Willeskopstraat 68–88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144611",
  origin: [127594.51,478637.85],
  groundHeight: 41.942,
  groundSamplePoints: [[-0.651,-9.327],[-4.399,-9.335],[3.097,-9.32],[-0.649,-10.378]],
  groundNapM: -1.048,
  parts: [
  {
    vertices: [
      [6.844,-7.963,-0.55],
      [-8.15,-7.991,-0.55],
      [-8.145,1.135,-0.55],
      [-4.893,1.138,-0.55],
      [-4.895,8.998,-0.55],
      [6.84,9.0,-0.55],
      [-8.15,-7.991,11.232],
      [6.844,-7.963,11.227],
      [-4.895,8.998,11.199],
      [-4.893,1.138,11.214],
      [6.84,9.0,11.195],
      [-8.145,1.135,11.215],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,0],
      [7,0,10],
      [2,11,9],
      [9,3,2],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.15,-7.992],[6.843,-7.963]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.61,0.72],[3.8,5.38,0.65],[6.39,7.96,0.65],[8.97,10.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.19,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "willeskopstraat-6888-amsterdam",
  name: "Willeskopstraat 68–88",
  description: "De gevel aan de waterzijde is circa 14,99 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00678/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
