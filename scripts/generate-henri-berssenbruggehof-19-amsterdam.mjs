// Henri Berssenbruggehof 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098514",
  origin: [128187.9,485694.84],
  groundHeight: 43.313,
  groundSamplePoints: [[-0.474,-5.034],[4.926,1.124]],
  groundNapM: 0.323,
  parts: [
  {
    vertices: [
      [-6.269,1.838,-0.55],
      [-2.647,5.969,-0.55],
      [6.264,-1.849,-0.55],
      [2.644,-5.977,-0.55],
      [-2.647,5.969,9.588],
      [-6.269,1.838,9.659],
      [6.264,-1.849,9.731],
      [2.644,-5.977,9.802],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.644,-5.973],[6.263,-1.845]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.13,0.65],[7.14,9.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.7,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "henri-berssenbruggehof-19-amsterdam",
  name: "Henri Berssenbruggehof 19",
  description: "De gevel aan de waterzijde is circa 5,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000537/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
