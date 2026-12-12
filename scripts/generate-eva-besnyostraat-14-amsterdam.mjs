// Eva Besnyöstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096983",
  origin: [128784.22,485046.59],
  groundHeight: 44.699,
  groundSamplePoints: [[4.259,4.85],[3.286,5.704],[5.232,3.995],[4.952,5.639]],
  groundNapM: 1.709,
  parts: [
  {
    vertices: [
      [1.421,5.542,-0.55],
      [5.314,2.122,-0.55],
      [-1.429,-5.552,-0.55],
      [-5.322,-2.135,-0.55],
      [0.497,-3.36,-0.55],
      [-3.256,0.217,-0.55],
      [5.314,2.122,9.185],
      [1.421,5.542,9.159],
      [-3.256,0.217,6.091],
      [-3.256,0.217,9.025],
      [-5.322,-2.135,6.213],
      [0.497,-3.36,6.105],
      [0.497,-3.36,9.046],
      [-1.429,-5.552,6.219],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [9,8,11],
      [11,12,9],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [10,3,2],
      [2,13,10],
      [4,11,2],
      [13,2,11],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.314,2.126],[1.422,5.545]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.74,0.65],[6.75,8.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.12,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-14-amsterdam",
  name: "Eva Besnyöstraat 14",
  description: "De gevel aan de waterzijde is circa 5,18 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
