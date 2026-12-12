// Hoek van Hollandstraat 1–7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128891",
  origin: [118056.48,484613.46],
  groundHeight: 43.688,
  groundSamplePoints: [[6.919,0.01],[6.93,-3.816],[6.908,3.835],[7.969,0.013]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [5.592,-7.66,-0.55],
      [-5.171,-7.688,-0.55],
      [-5.574,1.181,-0.55],
      [-5.593,7.65,-0.55],
      [5.548,7.642,-0.55],
      [0.045,7.646,-0.55],
      [0.075,-7.674,-0.55],
      [5.592,-7.66,12.266],
      [5.548,7.642,12.29],
      [0.045,7.646,16.342],
      [-5.593,7.65,12.301],
      [-5.574,1.181,12.3],
      [-5.171,-7.688,12.568],
      [0.075,-7.674,16.329],
    ],
    faces: [
      [2,3,5],
      [6,4,0],
      [6,1,2],
      [4,6,5],
      [5,6,2],
      [4,8,7],
      [7,0,4],
      [5,9,8],
      [8,4,5],
      [11,3,2],
      [3,11,10],
      [3,10,5],
      [9,5,10],
      [11,2,1],
      [1,12,11],
      [12,1,6],
      [6,13,12],
      [7,6,0],
      [6,7,13],
      [10,11,9],
      [13,9,11],
      [12,13,11],
      [8,9,13],
      [13,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.591,-7.645],[5.547,7.657]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.25,0.72],[4.44,6.38,0.65],[7.03,8.97,0.65],[9.77,11.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.62,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-17-amsterdam",
  name: "Hoek van Hollandstraat 1–7",
  description: "De gevel aan de waterzijde is circa 15,3 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_003004/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
