// Johan Coltermanpad 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239324",
  origin: [115324.06,488171.61],
  groundHeight: 42.312,
  groundSamplePoints: [[-0.15,7.602],[-1.586,7.575],[1.286,7.629],[-0.17,8.652]],
  groundNapM: -0.678,
  parts: [
  {
    vertices: [
      [2.971,-6.212,-0.55],
      [-2.713,-6.323,-0.55],
      [-2.994,6.203,-0.55],
      [2.751,6.31,-0.55],
      [2.928,-3.768,-0.55],
      [-2.767,-3.924,-0.55],
      [-2.767,-3.924,8.784],
      [-2.767,-3.924,3.074],
      [2.928,-3.768,3.115],
      [2.928,-3.768,8.791],
      [2.971,-6.212,3.191],
      [-2.994,6.203,8.914],
      [2.751,6.31,8.92],
      [-2.713,-6.323,3.148],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,7,8],
      [8,9,6],
      [4,8,0],
      [10,0,8],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [7,5,1],
      [1,13,7],
      [13,1,0],
      [0,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.748,6.306],[-2.997,6.198]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.74,0.72],[3.93,5.58,0.65],[6.59,8.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-18-amsterdam",
  name: "Johan Coltermanpad 18",
  description: "De gevel aan de waterzijde is circa 5,75 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003858/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
