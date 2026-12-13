// Bloemgracht 181 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174647",
  origin: [120327.21,487432.51],
  groundHeight: 43.589,
  groundSamplePoints: [[1.452,-4.092],[3.334,-3.423],[-0.429,-4.762],[1.804,-5.082]],
  groundNapM: 0.599,
  parts: [
  {
    vertices: [
      [-4.762,1.47,-0.55],
      [2.762,4.147,-0.55],
      [4.768,-1.492,-0.55],
      [-2.759,-4.169,-0.55],
      [-3.464,-2.182,-0.55],
      [0.692,-2.941,-0.55],
      [0.741,-2.855,4.982],
      [0.741,-2.855,2.759],
      [-1.25,-2.812,2.748],
      [-1.25,-2.812,4.214],
      [0.692,-2.941,5.056],
      [0.692,-2.941,2.759],
      [4.768,-1.492,2.785],
      [2.762,4.147,2.786],
      [-4.762,1.47,2.737],
      [-2.759,-4.169,5.12],
      [-3.353,-2.145,2.737],
      [-3.464,-2.182,2.737],
    ],
    faces: [
      [5,0,1],
      [1,2,5],
      [5,3,4],
      [0,5,4],
      [8,9,7],
      [6,7,9],
      [7,6,11],
      [10,11,6],
      [1,13,12],
      [12,2,1],
      [0,14,1],
      [13,1,14],
      [11,3,5],
      [11,10,15],
      [3,11,15],
      [11,5,2],
      [2,12,11],
      [8,16,9],
      [14,0,4],
      [4,17,14],
      [17,4,3],
      [3,15,17],
      [13,14,8],
      [7,11,12],
      [16,8,14],
      [17,16,14],
      [7,12,13],
      [7,13,8],
      [9,16,15],
      [10,6,9],
      [17,15,16],
      [15,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.763,-4.159],[4.763,-1.482]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.1,0.603]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.758,4.157],[-4.767,1.48]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.07,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-181-amsterdam",
  name: "Bloemgracht 181 (Amsterdam)",
  description: "Bloemgracht 181 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002958?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
