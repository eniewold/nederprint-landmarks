// Nieuwe Amstelstraat 52–58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182357",
  origin: [121984.73,486670.47],
  groundHeight: 44.243,
  groundSamplePoints: [[4.069,-3.366],[5.218,-2.509],[2.921,-4.224],[4.698,-4.208]],
  groundNapM: 1.253,
  parts: [
  {
    vertices: [
      [5.559,-0.583,-0.55],
      [0.965,-4.011,-0.55],
      [-5.01,-0.056,-0.55],
      [-1.782,4.33,-0.55],
      [-4.377,0.805,-0.55],
      [3.141,-2.388,-0.55],
      [1.72,-3.448,-0.55],
      [-1.782,4.33,16.74],
      [-4.377,0.805,14.271],
      [-4.377,0.805,16.733],
      [-1.375,-0.937,14.805],
      [-1.375,-0.937,16.766],
      [-5.01,-0.056,11.935],
      [5.559,-0.583,16.824],
      [0.965,-4.011,12.115],
      [3.141,-2.388,16.811],
      [3.141,-2.388,14.056],
      [1.095,-2.941,14.212],
      [1.095,-2.941,16.795],
      [1.72,-3.448,14.061],
    ],
    faces: [
      [5,3,0],
      [1,4,6],
      [4,1,2],
      [6,3,5],
      [3,6,4],
      [8,3,4],
      [8,9,7],
      [3,8,7],
      [9,8,10],
      [10,11,9],
      [12,4,2],
      [4,12,8],
      [3,7,0],
      [13,0,7],
      [12,2,1],
      [1,14,12],
      [16,5,0],
      [16,13,15],
      [13,16,0],
      [18,10,17],
      [10,18,11],
      [14,1,6],
      [6,19,14],
      [15,17,16],
      [17,15,18],
      [16,6,5],
      [6,16,19],
      [14,10,12],
      [10,8,12],
      [17,14,19],
      [10,14,17],
      [7,9,11],
      [15,13,11],
      [11,18,15],
      [7,11,13],
      [16,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.965,-3.999],[5.559,-0.57]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.66,0.613],[3.85,5.5,0.613],[6.51,8.16,0.613],[9.17,10.82,0.613],[11.83,13.48,0.613]],
    depth: 0.41,
    arch: 0,
    crown: 14.12,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-amstelstraat-5258-amsterdam",
  name: "Nieuwe Amstelstraat 52–58 (Amsterdam)",
  description: "Nieuwe Amstelstraat 52–58 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04397/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003902?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
