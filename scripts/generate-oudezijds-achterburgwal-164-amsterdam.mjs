// Oudezijds Achterburgwal 164 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178661",
  origin: [121575.15,487158.49],
  groundHeight: 43.608,
  groundSamplePoints: [[4.641,-2.314],[5.639,-0.757],[3.644,-3.872],[5.526,-2.88]],
  groundNapM: 0.618,
  parts: [
  {
    vertices: [
      [-2.314,4.678,-0.55],
      [5.496,1.518,-0.55],
      [1.506,-4.712,-0.55],
      [-4.964,-1.872,-0.55],
      [-3.916,0.719,-0.55],
      [1.384,3.182,-0.55],
      [4.607,0.131,-0.55],
      [2.893,-2.546,-0.55],
      [1.506,-4.712,9.084],
      [2.893,-2.546,13.045],
      [5.496,1.518,8.116],
      [1.384,3.182,6.169],
      [1.384,3.182,8.021],
      [1.897,1.508,8.13],
      [-3.916,0.719,13.109],
      [-4.964,-1.872,8.776],
      [-2.314,4.678,6.586],
      [4.607,0.131,8.211],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [5,1,6],
      [4,7,2],
      [7,4,5],
      [7,5,6],
      [7,9,8],
      [8,2,7],
      [11,12,10],
      [1,5,11],
      [11,10,1],
      [12,11,13],
      [15,4,3],
      [4,15,14],
      [15,3,2],
      [2,8,15],
      [0,16,11],
      [11,5,0],
      [16,0,4],
      [4,14,16],
      [6,17,7],
      [9,7,17],
      [1,10,6],
      [17,6,10],
      [14,8,9],
      [8,14,15],
      [16,14,13],
      [13,11,16],
      [9,17,13],
      [9,13,14],
      [12,13,10],
      [17,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.51,-4.701],[5.499,1.529]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.36,0.72],[5.44,7.49,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.13,
    sill: true,
    ledge: 4.88,
    top: {"center":3.7,"width":6.32,"peak":12.96,"eave":7.98,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-164-amsterdam",
  name: "Oudezijds Achterburgwal 164",
  description: "De gevel aan de waterzijde is circa 7,4 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01636/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
