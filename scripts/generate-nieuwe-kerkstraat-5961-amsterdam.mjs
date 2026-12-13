// Nieuwe Kerkstraat 59–61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181846",
  origin: [122165.27,486367.01],
  groundHeight: 44.963,
  groundSamplePoints: [[-2.168,7.284],[-0.41,7.804],[-3.926,6.763],[-2.466,8.29]],
  groundNapM: 1.973,
  parts: [
  {
    vertices: [
      [-1.563,-6.979,-0.55],
      [-1.89,-5.868,-0.55],
      [-2.063,-5.922,-0.55],
      [-5.303,4.951,-0.55],
      [1.728,7.033,-0.55],
      [5.297,-4.948,-0.55],
      [4.932,-3.722,-0.55],
      [-5.303,4.951,15.114],
      [-2.063,-5.922,15.253],
      [-1.89,-5.868,12.176],
      [-1.89,-5.868,15.253],
      [-1.563,-6.979,12.143],
      [5.297,-4.948,12.108],
      [1.728,7.033,15.121],
      [4.932,-3.722,12.144],
      [4.932,-3.722,15.259],
    ],
    faces: [
      [1,3,4],
      [1,6,5],
      [5,0,1],
      [3,1,2],
      [6,1,4],
      [7,3,2],
      [2,8,7],
      [9,2,1],
      [9,10,8],
      [2,9,8],
      [12,0,5],
      [0,12,11],
      [3,7,4],
      [13,4,7],
      [6,14,12],
      [12,5,6],
      [15,9,14],
      [9,15,10],
      [4,13,14],
      [14,6,4],
      [15,14,13],
      [11,1,0],
      [1,11,9],
      [8,10,7],
      [13,7,10],
      [15,13,10],
      [12,14,9],
      [9,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.731,-7.032],[5.3,-4.951]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.709],[4.03,5.83,0.65],[6.84,8.64,0.65],[9.65,11.45,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.09,
    sill: false,
    ledge: 3.36,
  },
  {
    line: [[1.731,7.03],[-5.301,4.948]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.85,0.709],[4.04,5.88,0.65],[6.89,8.74,0.65],[9.75,11.59,0.65],[12.6,14.44,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-5961-amsterdam",
  name: "Nieuwe Kerkstraat 59–61 (Amsterdam)",
  description: "Nieuwe Kerkstraat 59–61 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02549/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
