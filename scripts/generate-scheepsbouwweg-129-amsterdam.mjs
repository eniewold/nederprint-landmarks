// Scheepsbouwweg 129 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249144",
  origin: [121793.84,491054.65],
  groundHeight: 44.25,
  groundSamplePoints: [[7.533,-2.08],[7.233,-3.162],[7.832,-0.999],[6.521,-1.8]],
  groundNapM: 1.26,
  parts: [
  {
    vertices: [
      [4.621,-3.588,-0.55],
      [-5.817,-0.698,-0.55],
      [-4.618,3.629,-0.55],
      [5.818,0.738,-0.55],
      [4.621,-3.588,6.979],
      [-2.22,2.965,-0.55],
      [-3.139,-1.44,-0.55],
      [5.818,0.738,7.016],
      [-2.22,2.965,3.598],
      [-2.22,2.965,6.938],
      [-2.412,0.77,3.608],
      [-2.412,0.77,6.924],
      [-5.817,-0.698,3.624],
      [-3.139,-1.44,3.621],
      [-3.139,-1.44,6.904],
      [-4.618,3.629,3.6],
    ],
    faces: [
      [6,3,0],
      [5,6,1],
      [1,2,5],
      [3,6,5],
      [8,9,7],
      [3,5,8],
      [8,7,3],
      [11,8,10],
      [8,11,9],
      [13,1,6],
      [1,13,12],
      [14,10,13],
      [10,14,11],
      [3,7,4],
      [4,0,3],
      [15,2,1],
      [1,12,15],
      [2,15,8],
      [8,5,2],
      [13,6,0],
      [13,4,14],
      [4,13,0],
      [13,10,12],
      [15,12,10],
      [8,15,10],
      [7,9,11],
      [14,4,11],
      [7,11,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.621,-3.604],[5.818,0.723]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.94,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-129-amsterdam",
  name: "Scheepsbouwweg 129",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01397/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
