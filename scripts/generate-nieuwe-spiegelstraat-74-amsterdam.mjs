// Nieuwe Spiegelstraat 74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170890",
  origin: [121010.51,486246.47],
  groundHeight: 44.173,
  groundSamplePoints: [[5.242,-2.946],[4.734,-3.861],[5.751,-2.032],[6.16,-3.457]],
  groundNapM: 1.183,
  parts: [
  {
    vertices: [
      [-5.071,0.453,-0.55],
      [-3.037,4.111,-0.55],
      [5.08,-0.468,-0.55],
      [3.045,-4.125,-0.55],
      [-2.762,-0.849,-0.55],
      [-0.878,2.892,-0.55],
      [-0.878,2.892,6.658],
      [-3.037,4.111,6.67],
      [-0.878,2.892,9.301],
      [-1.241,2.652,6.604],
      [-1.241,2.652,9.312],
      [-0.808,2.097,6.563],
      [-0.808,2.097,9.294],
      [-5.071,0.453,6.077],
      [3.045,-4.125,9.129],
      [5.08,-0.468,9.078],
      [-2.762,-0.849,6.064],
      [-2.762,-0.849,9.346],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [1,7,6],
      [6,5,1],
      [9,10,6],
      [8,6,10],
      [12,9,11],
      [9,12,10],
      [13,1,0],
      [1,13,7],
      [2,15,3],
      [14,3,15],
      [6,8,15],
      [2,5,6],
      [6,15,2],
      [16,0,4],
      [0,16,13],
      [16,4,3],
      [16,14,17],
      [14,16,3],
      [17,11,16],
      [11,17,12],
      [7,13,9],
      [9,6,7],
      [16,11,9],
      [16,9,13],
      [8,10,12],
      [14,15,12],
      [12,17,14],
      [8,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.045,-4.119],[5.08,-0.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.2,0.72],[4.28,5.9,0.58],[6.8,8.43,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.07,
    sill: true,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-74-amsterdam",
  name: "Nieuwe Spiegelstraat 74 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 74 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00247/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
