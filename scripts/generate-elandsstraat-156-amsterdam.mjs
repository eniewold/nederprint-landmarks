// Elandsstraat 156 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174338",
  origin: [120380.42,487026.32],
  groundHeight: 43.397,
  groundSamplePoints: [[2.436,-5.767],[1.277,-6.319],[3.595,-5.215],[2.888,-6.715]],
  groundNapM: 0.407,
  parts: [
  {
    vertices: [
      [-4.242,3.459,-0.55],
      [0.583,5.537,-0.55],
      [4.174,-3.456,-0.55],
      [-0.462,-5.664,-0.55],
      [1.816,-4.579,-0.55],
      [0.378,-5.265,-0.55],
      [-3.586,3.742,-0.55],
      [-2.105,4.379,-0.55],
      [-3.586,3.742,8.63],
      [-4.242,3.459,8.638],
      [4.174,-3.456,6.822],
      [0.583,5.537,6.289],
      [-0.462,-5.664,8.637],
      [0.378,-5.265,8.627],
      [-2.105,4.379,11.591],
      [1.816,-4.579,11.551],
    ],
    faces: [
      [6,5,0],
      [5,3,0],
      [7,1,2],
      [5,6,4],
      [4,7,2],
      [7,4,6],
      [0,9,8],
      [8,6,0],
      [1,11,2],
      [10,2,11],
      [12,0,3],
      [0,12,9],
      [13,3,5],
      [3,13,12],
      [6,8,7],
      [14,7,8],
      [7,14,11],
      [11,1,7],
      [13,5,4],
      [4,15,13],
      [10,4,2],
      [4,10,15],
      [8,9,13],
      [12,13,9],
      [8,15,14],
      [15,8,13],
      [11,14,10],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.462,-5.652],[4.174,-3.444]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.77,3.23,0.558],[4.09,5.57,0.558],[6.74,8.22,0.558]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.58,
    sill: true,
    ledge: 3.52,
  },
  {
    line: [[0.583,5.549],[-4.242,3.471]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.36,0.57],[5.44,7.49,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-156-amsterdam",
  name: "Elandsstraat 156 (Amsterdam)",
  description: "Elandsstraat 156 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00036/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
