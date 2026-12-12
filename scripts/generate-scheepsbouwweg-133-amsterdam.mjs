// Scheepsbouwweg 133 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249146",
  origin: [121796.24,491063.33],
  groundHeight: 44.243,
  groundSamplePoints: [[7.533,-2.082],[7.232,-3.168],[7.833,-0.996],[6.521,-1.802]],
  groundNapM: 1.253,
  parts: [
  {
    vertices: [
      [4.62,-3.599,-0.55],
      [-5.814,-0.71,-0.55],
      [-4.611,3.635,-0.55],
      [5.82,0.745,-0.55],
      [-2.776,3.126,-0.55],
      [-2.674,-1.579,-0.55],
      [-4.611,3.635,3.63],
      [5.82,0.745,7.03],
      [-2.776,3.126,3.609],
      [-2.776,3.126,6.94],
      [-2.437,-0.593,3.602],
      [-2.437,-0.593,6.923],
      [-5.814,-0.71,3.639],
      [-2.674,-1.579,3.604],
      [-2.674,-1.579,6.915],
      [4.62,-3.599,6.991],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [8,9,7],
      [3,4,8],
      [8,7,3],
      [11,8,10],
      [8,11,9],
      [13,1,5],
      [1,13,12],
      [14,10,13],
      [10,14,11],
      [3,7,15],
      [15,0,3],
      [6,2,1],
      [1,12,6],
      [13,5,0],
      [13,15,14],
      [15,13,0],
      [2,6,8],
      [8,4,2],
      [7,9,11],
      [14,15,11],
      [7,11,15],
      [13,10,12],
      [6,12,8],
      [10,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.619,-3.614],[5.82,0.729]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.96,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-133-amsterdam",
  name: "Scheepsbouwweg 133",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01399/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
