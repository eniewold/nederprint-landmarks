// Boomstraat 92 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173574",
  origin: [120690.38,488023.85],
  groundHeight: 43.537,
  groundSamplePoints: [[-1.599,5.299],[-2.511,5.025],[-0.687,5.574],[-1.902,6.305]],
  groundNapM: 0.547,
  parts: [
  {
    vertices: [
      [-3.035,3.47,-0.55],
      [0.614,4.568,-0.55],
      [2.982,-3.307,-0.55],
      [0.127,-4.289,-0.55],
      [-0.637,-4.506,-0.55],
      [1.23,-3.91,-0.55],
      [-0.843,4.128,-0.55],
      [0.127,-4.289,8.222],
      [1.23,-3.91,9.871],
      [-3.035,3.47,6.582],
      [-0.637,-4.506,7.096],
      [0.614,4.568,7.5],
      [-0.843,4.128,9.827],
      [2.982,-3.307,7.045],
    ],
    faces: [
      [0,3,4],
      [3,0,6],
      [6,1,2],
      [3,6,5],
      [5,6,2],
      [7,3,5],
      [5,8,7],
      [9,0,4],
      [4,10,9],
      [10,4,3],
      [3,7,10],
      [6,12,11],
      [11,1,6],
      [1,11,13],
      [13,2,1],
      [13,5,2],
      [5,13,8],
      [0,9,6],
      [12,6,9],
      [11,12,13],
      [8,13,12],
      [7,9,10],
      [9,7,8],
      [9,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.637,-4.518],[3.03,-3.48]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.48,0.72],[5.11,7.01,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.81,
    sill: true,
    ledge: 4.72,
  },
  {
    line: [[0.614,4.555],[-3.035,3.458]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.19,0.72],[5.27,7.15,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-92-amsterdam",
  name: "Boomstraat 92 (Amsterdam)",
  description: "Boomstraat 92 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00116/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
