// Noorderstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179112",
  origin: [121412.69,486042.89],
  groundHeight: 43.887,
  groundSamplePoints: [[-1.127,-4.855],[-2.073,-4.633],[-0.18,-5.078],[-1.367,-5.877]],
  groundNapM: 0.897,
  parts: [
  {
    vertices: [
      [1.075,-3.973,-0.55],
      [-2.712,-3.083,-0.55],
      [-1.08,3.999,-0.55],
      [2.71,3.126,-0.55],
      [0.329,3.674,-0.55],
      [2.182,3.247,-0.55],
      [0.595,-3.86,-0.55],
      [-1.588,-3.347,-0.55],
      [2.71,3.126,10.68],
      [2.182,3.247,11.305],
      [-2.712,-3.083,9.132],
      [-1.588,-3.347,11.159],
      [0.329,3.674,11.386],
      [-1.08,3.999,8.844],
      [1.075,-3.973,10.75],
      [0.595,-3.86,11.319],
      [0.762,2.371,12.688],
      [-0.299,-2.029,12.785],
    ],
    faces: [
      [7,2,4],
      [6,3,0],
      [2,7,1],
      [3,6,5],
      [6,7,4],
      [5,6,4],
      [5,9,8],
      [8,3,5],
      [10,1,7],
      [7,11,10],
      [2,13,4],
      [12,4,13],
      [3,8,0],
      [14,0,8],
      [4,12,9],
      [9,5,4],
      [11,7,6],
      [6,15,11],
      [14,6,0],
      [6,14,15],
      [13,2,1],
      [1,10,13],
      [9,12,16],
      [15,17,11],
      [16,17,8],
      [8,9,16],
      [15,14,17],
      [8,17,14],
      [17,10,11],
      [10,17,16],
      [16,12,13],
      [10,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.711,-3.096],[1.075,-3.986]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.71,2.95,0.72],[3.78,5.22,0.58],[6.48,7.92,0.58],[8.82,10.26,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.62,
    sill: true,
    ledge: 3.3,
  },
  {
    line: [[2.71,3.112],[-1.08,3.985]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.75,0.72],[4.83,6.83,0.58],[7.73,9.72,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderstraat-63-amsterdam",
  name: "Noorderstraat 63 (Amsterdam)",
  description: "Noorderstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01073/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
