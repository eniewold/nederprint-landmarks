// Brouwersgracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175372",
  origin: [121340.63,488006.96],
  groundHeight: 43.35,
  groundSamplePoints: [[2.318,6.361],[0.956,6.846],[3.68,5.876],[2.67,7.35]],
  groundNapM: 0.36,
  parts: [
  {
    vertices: [
      [0.864,-6.088,-0.55],
      [-4.593,-4.079,-0.55],
      [-0.858,6.053,-0.55],
      [-0.281,5.848,-0.55],
      [0.418,4.673,-0.55],
      [0.805,5.461,-0.55],
      [4.59,4.114,-0.55],
      [-1.981,-5.04,-0.55],
      [2.553,4.839,-0.55],
      [-4.593,-4.079,13.867],
      [-1.981,-5.04,18.147],
      [0.864,-6.088,13.586],
      [4.59,4.114,13.592],
      [-0.858,6.053,13.744],
      [1.162,3.423,18.079],
      [1.162,3.423,16.447],
      [0.418,4.673,16.33],
      [0.805,5.461,16.459],
      [2.553,4.839,16.845],
      [2.29,3.914,16.739],
      [-0.281,5.848,14.687],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,8],
      [4,6,0],
      [1,4,7],
      [6,4,8],
      [7,4,0],
      [9,1,7],
      [7,10,9],
      [6,12,11],
      [11,0,6],
      [13,2,1],
      [1,9,13],
      [11,7,0],
      [7,11,10],
      [15,16,14],
      [16,5,4],
      [5,16,17],
      [8,18,12],
      [12,6,8],
      [5,17,8],
      [18,8,17],
      [14,19,15],
      [3,20,4],
      [16,4,20],
      [2,13,3],
      [20,3,13],
      [17,16,19],
      [19,18,17],
      [15,19,16],
      [12,18,19],
      [10,11,12],
      [19,14,10],
      [10,12,19],
      [16,13,9],
      [9,10,14],
      [13,16,20],
      [9,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.589,4.119],[-0.859,6.059]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.0,0.72],[5.08,7.41,0.58],[8.31,10.64,0.58],[11.54,13.87,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 14.51,
    sill: false,
    ledge: 4.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-13-amsterdam",
  name: "Brouwersgracht 13",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00887/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
