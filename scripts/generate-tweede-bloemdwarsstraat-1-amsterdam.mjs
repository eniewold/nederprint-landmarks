// Tweede Bloemdwarsstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174270",
  origin: [120422.11,487491.9],
  groundHeight: 44.11,
  groundSamplePoints: [[-2.391,6.698],[-3.576,6.268],[-1.205,7.127],[-2.749,7.685]],
  groundNapM: 1.12,
  parts: [
  {
    vertices: [
      [-4.297,4.56,-0.55],
      [0.444,6.278,-0.55],
      [4.307,-4.592,-0.55],
      [-0.443,-6.282,-0.55],
      [-1.921,5.421,-0.55],
      [-0.298,6.01,-0.55],
      [3.032,-1.003,-0.55],
      [2.054,-5.394,-0.55],
      [-0.298,6.01,8.583],
      [-1.921,5.421,11.633],
      [0.444,6.278,8.705],
      [2.054,-5.394,11.69],
      [4.307,-4.592,7.464],
      [3.032,-1.003,8.822],
      [3.032,-1.003,7.374],
      [2.291,-1.17,8.704],
      [-0.443,-6.282,7.099],
      [-4.297,4.56,7.252],
    ],
    faces: [
      [6,0,4],
      [6,5,1],
      [7,6,2],
      [6,7,3],
      [6,4,5],
      [0,6,3],
      [4,9,8],
      [8,5,4],
      [5,8,1],
      [10,1,8],
      [12,7,2],
      [7,12,11],
      [1,10,14],
      [14,6,1],
      [13,14,10],
      [14,13,15],
      [6,14,2],
      [12,2,14],
      [16,3,7],
      [7,11,16],
      [0,17,4],
      [9,4,17],
      [16,0,3],
      [0,16,17],
      [10,8,15],
      [15,13,10],
      [15,8,9],
      [12,14,15],
      [9,11,15],
      [12,15,11],
      [17,16,11],
      [11,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.44,6.288],[-4.301,4.569]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.59,0.72],[5.67,7.95,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.59,
    sill: true,
    ledge: 5.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-bloemdwarsstraat-1-amsterdam",
  name: "Tweede Bloemdwarsstraat 1",
  description: "De gevel aan de waterzijde is circa 5,04 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00661/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
