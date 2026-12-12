// Oude Waal 18–19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182108",
  origin: [122084.48,487335.04],
  groundHeight: 44.568,
  groundSamplePoints: [[5.105,5.551],[6.78,4.006],[3.43,7.096],[5.817,6.323]],
  groundNapM: 1.578,
  parts: [
  {
    vertices: [
      [-7.598,-1.601,-0.55],
      [0.84,7.649,-0.55],
      [4.488,4.278,-0.55],
      [4.449,4.228,-0.55],
      [7.539,1.468,-0.55],
      [-0.685,-7.546,-0.55],
      [-0.685,-7.546,15.473],
      [7.539,1.468,15.625],
      [4.449,4.228,15.824],
      [4.488,4.278,15.825],
      [0.84,7.649,16.064],
      [-7.598,-1.601,15.909],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [4,7,6],
      [6,5,4],
      [2,9,8],
      [8,3,2],
      [3,8,7],
      [7,4,3],
      [1,10,9],
      [9,2,1],
      [6,0,5],
      [0,6,11],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,8],
      [10,11,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.539,1.469],[0.84,7.649]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.44,0.58],[7.34,9.3,0.58],[10.2,12.16,0.58],[13.06,15.02,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.66,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-waal-1819-amsterdam",
  name: "Oude Waal 18–19",
  description: "De gevel aan de waterzijde is circa 9,11 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_02003/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
