// Zwanebloemlaan 290 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130878",
  origin: [128469.34,485011.57],
  groundHeight: 43.848,
  groundSamplePoints: [[4.522,5.147],[3.52,6.026],[5.524,4.267],[5.215,5.936]],
  groundNapM: 0.858,
  parts: [
  {
    vertices: [
      [1.629,5.889,-0.55],
      [5.635,2.369,-0.55],
      [-1.628,-5.893,-0.55],
      [-5.634,-2.372,-0.55],
      [5.635,2.369,11.609],
      [1.629,5.889,11.619],
      [-1.628,-5.893,11.452],
      [-5.634,-2.372,11.462],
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
    line: [[5.634,2.373],[1.628,5.892]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.57,0.65],[6.58,8.25,0.65],[9.26,10.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.57,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-290-amsterdam",
  name: "Zwanebloemlaan 290",
  description: "De gevel aan de waterzijde is circa 5,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00970/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
