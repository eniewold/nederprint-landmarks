// Hazenstraat 72–74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170203",
  origin: [120488.13,486993.27],
  groundHeight: 43.327,
  groundSamplePoints: [[3.226,1.63],[4.223,-0.583],[2.228,3.842],[4.183,2.061]],
  groundNapM: 0.337,
  parts: [
  {
    vertices: [
      [3.599,-2.543,-0.55],
      [3.991,-3.362,-0.55],
      [3.21,-3.862,-0.55],
      [0.004,-5.523,-0.55],
      [-4.014,3.438,-0.55],
      [-0.0,5.487,-0.55],
      [-1.733,4.603,-0.55],
      [2.33,-4.318,-0.55],
      [3.991,-3.362,9.934],
      [3.599,-2.543,9.968],
      [3.21,-3.862,11.349],
      [-0.0,5.487,9.973],
      [-1.733,4.603,12.976],
      [-4.014,3.438,9.52],
      [0.004,-5.523,9.344],
      [2.33,-4.318,12.879],
    ],
    faces: [
      [0,4,6],
      [6,5,0],
      [0,1,2],
      [4,7,3],
      [7,4,0],
      [7,0,2],
      [0,9,8],
      [8,1,0],
      [8,2,1],
      [2,8,10],
      [5,11,9],
      [9,0,5],
      [6,12,11],
      [11,5,6],
      [14,4,3],
      [4,14,13],
      [14,3,7],
      [7,15,14],
      [10,7,2],
      [7,10,15],
      [4,13,6],
      [12,6,13],
      [15,12,13],
      [13,14,15],
      [9,11,12],
      [10,8,9],
      [12,15,9],
      [10,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.99,-3.35],[0.0,5.5]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.89,0.574],[4.97,7.07,0.574],[7.97,10.07,0.574]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.71,
    sill: true,
    ledge: 4.41,
  },
  {
    line: [[0.003,-5.51],[3.99,-3.35]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.84,0.72],[4.92,6.97,0.58],[7.87,9.93,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-7274-amsterdam",
  name: "Hazenstraat 72–74 (Amsterdam)",
  description: "Hazenstraat 72–74 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00529/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
