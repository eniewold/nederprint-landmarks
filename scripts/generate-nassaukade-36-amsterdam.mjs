// Nassaukade 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156016",
  origin: [120435.86,488424.36],
  groundHeight: 43.896,
  groundSamplePoints: [[6.11,-6.662],[4.755,-7.437],[7.465,-5.887],[6.632,-7.573]],
  groundNapM: 0.906,
  parts: [
  {
    vertices: [
      [8.149,-3.939,-0.55],
      [2.729,-7.039,-0.55],
      [-7.682,3.226,-0.55],
      [-3.302,7.544,-0.55],
      [2.729,-7.039,17.147],
      [8.149,-3.939,17.148],
      [-3.302,7.544,15.956],
      [-7.682,3.226,16.074],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.73,-7.04],[8.15,-3.94]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.59,0.65],[6.6,8.31,0.65],[9.32,11.02,0.65],[12.03,13.73,0.65],[14.74,16.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.09,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-36-amsterdam",
  name: "Nassaukade 36",
  description: "De gevel aan de waterzijde is circa 6,24 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01288/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
