// Wethouder De Vriesplantsoen 47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147648",
  origin: [128107.59,478546.12],
  groundHeight: 42.104,
  groundSamplePoints: [[1.358,8.345],[0.844,8.345],[1.872,8.346],[1.357,9.395]],
  groundNapM: -0.886,
  parts: [
  {
    vertices: [
      [-0.376,4.085,-0.55],
      [0.333,4.795,-0.55],
      [0.332,6.983,-0.55],
      [2.387,6.984,-0.55],
      [2.392,-5.507,-0.55],
      [-2.728,-5.506,-0.55],
      [-2.732,4.083,-0.55],
      [0.06,4.521,-0.55],
      [2.388,4.563,-0.55],
      [-2.729,-2.071,-0.55],
      [2.391,-2.064,-0.55],
      [0.332,6.983,2.446],
      [0.333,4.795,2.448],
      [2.387,6.984,2.411],
      [2.392,-5.507,5.479],
      [2.391,-2.064,8.992],
      [-0.376,4.085,2.886],
      [-2.732,4.083,2.885],
      [0.06,4.521,2.453],
      [-2.728,-5.506,5.49],
      [-2.729,-2.071,8.995],
      [2.388,4.563,2.413],
    ],
    faces: [
      [9,6,0],
      [1,2,3],
      [9,10,4],
      [4,5,9],
      [8,0,7],
      [1,3,8],
      [0,10,9],
      [8,7,1],
      [0,8,10],
      [11,2,1],
      [1,12,11],
      [2,11,13],
      [13,3,2],
      [10,15,14],
      [14,4,10],
      [6,17,0],
      [16,0,17],
      [0,16,18],
      [18,7,0],
      [14,5,4],
      [5,14,19],
      [19,9,5],
      [9,19,20],
      [8,21,10],
      [15,10,21],
      [17,6,9],
      [9,20,17],
      [3,13,8],
      [21,8,13],
      [12,1,7],
      [7,18,12],
      [15,19,14],
      [19,15,20],
      [20,15,16],
      [16,17,20],
      [21,18,16],
      [21,16,15],
      [13,11,12],
      [12,18,21],
      [21,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.386,6.996],[0.331,6.995]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-47-amsterdam",
  name: "Wethouder De Vriesplantsoen 47",
  description: "De gevel aan de waterzijde is circa 2,06 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00334/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
