// Tweede Rozendwarsstraat 4–6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175001",
  origin: [120355.78,487308.24],
  groundHeight: 43.421,
  groundSamplePoints: [[5.58,2.212],[4.912,3.993],[6.247,0.431],[6.563,2.581]],
  groundNapM: 0.431,
  parts: [
  {
    vertices: [
      [-5.741,1.746,-0.55],
      [2.98,5.286,-0.55],
      [5.652,-1.836,-0.55],
      [-2.879,-5.302,-0.55],
      [-3.983,2.459,-0.55],
      [-1.122,-4.589,-0.55],
      [0.409,4.242,-0.55],
      [3.114,-2.867,-0.55],
      [0.409,4.242,12.817],
      [-3.983,2.459,4.351],
      [-3.983,2.459,12.774],
      [2.98,5.286,10.186],
      [0.409,4.242,13.6],
      [3.114,-2.867,12.778],
      [3.114,-2.867,13.585],
      [5.652,-1.836,10.216],
      [-5.741,1.746,3.673],
      [-2.879,-5.302,3.719],
      [-1.122,-4.589,12.737],
      [-1.122,-4.589,4.397],
    ],
    faces: [
      [4,3,0],
      [2,6,1],
      [6,2,7],
      [3,4,5],
      [6,7,4],
      [5,4,7],
      [9,10,8],
      [6,4,9],
      [9,8,6],
      [8,12,11],
      [1,6,11],
      [8,11,6],
      [14,8,13],
      [8,14,12],
      [1,11,2],
      [15,2,11],
      [16,0,3],
      [3,17,16],
      [15,7,2],
      [13,15,14],
      [7,15,13],
      [19,5,7],
      [19,13,18],
      [13,19,7],
      [10,9,19],
      [19,18,10],
      [0,16,4],
      [9,4,16],
      [17,3,5],
      [5,19,17],
      [11,12,15],
      [14,15,12],
      [13,8,10],
      [10,18,13],
      [9,16,17],
      [17,19,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.651,-1.824],[2.98,5.3]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.81,3.67,0.581],[4.86,7.14,0.581],[7.59,9.88,0.581]],
    depth: 0.41,
    arch: 0,
    crown: 10.8,
    sill: false,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-rozendwarsstraat-46-amsterdam",
  name: "Tweede Rozendwarsstraat 4–6 (Amsterdam)",
  description: "Tweede Rozendwarsstraat 4–6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01389/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002594?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
