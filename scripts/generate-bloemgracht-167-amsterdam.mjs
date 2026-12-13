// Bloemgracht 167 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167880",
  origin: [120327.66,487450.07],
  groundHeight: 43.13,
  groundSamplePoints: [[3.558,1.24],[2.632,3.963],[4.485,-1.482],[4.553,1.579]],
  groundNapM: 0.14,
  parts: [
  {
    vertices: [
      [-0.281,-6.302,-0.55],
      [-4.224,4.503,-0.55],
      [0.433,6.24,-0.55],
      [4.137,-4.649,-0.55],
      [-3.166,4.897,-0.55],
      [0.116,6.122,-0.55],
      [4.137,-4.649,3.331],
      [0.433,6.24,3.311],
      [0.116,6.122,9.689],
      [0.116,6.122,3.314],
      [-3.166,4.897,3.341],
      [-3.166,4.897,9.45],
      [-0.281,-6.302,3.368],
      [-4.224,4.503,3.35],
      [-3.05,4.461,3.343],
      [-3.05,4.461,9.411],
      [0.293,5.659,3.315],
      [0.293,5.659,9.649],
    ],
    faces: [
      [4,3,0],
      [0,1,4],
      [3,5,2],
      [5,3,4],
      [2,7,3],
      [6,3,7],
      [10,11,9],
      [5,4,9],
      [8,9,11],
      [10,9,4],
      [5,9,7],
      [7,2,5],
      [6,0,3],
      [0,6,12],
      [1,13,10],
      [10,4,1],
      [13,1,0],
      [0,12,13],
      [15,10,14],
      [10,15,11],
      [15,14,16],
      [16,17,15],
      [9,8,17],
      [17,16,9],
      [12,6,14],
      [10,13,14],
      [7,9,16],
      [12,14,13],
      [7,16,6],
      [16,14,6],
      [11,15,17],
      [17,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.133,-4.639],[0.428,6.25]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.64,0.558]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.286,-6.292],[4.133,-4.639]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.51]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-167-amsterdam",
  name: "Bloemgracht 167 (Amsterdam)",
  description: "Bloemgracht 167 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002958?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
