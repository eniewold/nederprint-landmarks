// Warmoesstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178891",
  origin: [121732.97,487665.95],
  groundHeight: 44.787,
  groundSamplePoints: [[1.997,2.878],[5.525,0.596],[-1.53,5.16],[2.568,3.759]],
  groundNapM: 1.797,
  parts: [
  {
    vertices: [
      [8.32,-2.817,-0.55],
      [5.401,-6.178,-0.55],
      [-8.133,2.767,-0.55],
      [-5.791,6.311,-0.55],
      [-3.297,-0.43,-0.55],
      [-6.099,1.423,-0.55],
      [-8.133,2.767,11.352],
      [-6.099,1.423,8.981],
      [-6.099,1.423,11.343],
      [-4.662,1.934,11.326],
      [-5.791,6.311,11.306],
      [8.32,-2.817,11.24],
      [-3.297,-0.43,11.331],
      [-3.297,-0.43,9.081],
      [5.401,-6.178,11.291],
      [-2.965,0.769,11.319],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [3,4,5],
      [4,3,0],
      [7,2,5],
      [7,8,6],
      [2,7,6],
      [8,7,9],
      [10,3,2],
      [2,6,10],
      [3,10,11],
      [11,0,3],
      [13,4,1],
      [13,14,12],
      [14,13,1],
      [0,11,1],
      [14,1,11],
      [7,5,4],
      [4,13,7],
      [13,12,15],
      [13,9,7],
      [9,13,15],
      [6,8,9],
      [14,11,15],
      [15,12,14],
      [10,6,9],
      [10,15,11],
      [10,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.4,-6.181],[8.319,-2.82]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.37,0.72],[4.89,7.14,0.58],[8.04,10.29,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.21,
    sill: true,
    ledge: 4.61,
  },
  {
    line: [[8.319,-2.82],[-5.791,6.309]],
    margin: 0.44,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,4.1,0.528],[5.18,7.43,0.528],[8.33,10.58,0.528]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-30-amsterdam",
  name: "Warmoesstraat 30 (Amsterdam)",
  description: "Warmoesstraat 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01825/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
