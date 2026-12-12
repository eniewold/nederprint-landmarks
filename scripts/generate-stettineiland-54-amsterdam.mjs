// Stettineiland 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247662",
  origin: [120442.59,489694.7],
  groundHeight: 42.566,
  groundSamplePoints: [[5.483,0.971],[2.899,2.422]],
  groundNapM: -0.424,
  parts: [
  {
    vertices: [
      [5.422,-2.691,-0.55],
      [1.709,-5.801,-0.55],
      [-5.416,2.713,-0.55],
      [-1.695,5.81,-0.55],
      [-0.026,3.816,-0.55],
      [-3.823,0.807,-0.55],
      [2.81,0.427,-0.55],
      [-0.9,-2.683,-0.55],
      [-3.823,0.807,9.719],
      [-3.823,0.807,8.021],
      [-0.9,-2.683,13.743],
      [-5.416,2.713,8.193],
      [-1.695,5.81,8.16],
      [1.709,-5.801,10.036],
      [5.422,-2.691,10.033],
      [2.81,0.427,13.743],
      [-0.309,3.468,9.914],
      [-0.309,3.468,7.976],
      [-0.026,3.816,9.838],
      [-0.026,3.816,7.979],
    ],
    faces: [
      [7,0,1],
      [3,5,2],
      [5,3,4],
      [0,7,6],
      [4,7,5],
      [7,4,6],
      [9,5,7],
      [9,10,8],
      [10,9,7],
      [9,2,5],
      [2,9,11],
      [2,11,12],
      [12,3,2],
      [13,7,1],
      [7,13,10],
      [14,1,0],
      [1,14,13],
      [6,15,14],
      [14,0,6],
      [9,8,17],
      [16,17,8],
      [18,19,17],
      [17,16,18],
      [19,18,15],
      [6,4,19],
      [19,15,6],
      [3,12,19],
      [19,4,3],
      [10,13,14],
      [14,15,10],
      [8,10,16],
      [15,18,16],
      [15,16,10],
      [9,17,11],
      [12,11,17],
      [19,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.709,-5.803],[5.422,-2.695]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.65,0.65],[7.66,9.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.47,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-54-amsterdam",
  name: "Stettineiland 54",
  description: "De gevel aan de waterzijde is circa 4,84 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2016/06/15/TMX7315080123-000291/pano_0000_001685/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
