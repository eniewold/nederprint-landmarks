// Nieuwendijk 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179606",
  origin: [121467.02,487977.94],
  groundHeight: 45.295,
  groundSamplePoints: [[8.869,5.023],[9.581,4.063],[8.156,5.983],[9.712,5.649]],
  groundNapM: 2.305,
  parts: [
  {
    vertices: [
      [-9.0,-2.276,-0.55],
      [6.36,6.134,-0.55],
      [9.209,2.294,-0.55],
      [0.39,-2.565,-0.55],
      [-7.519,-6.096,-0.55],
      [-2.47,1.299,-0.55],
      [-0.956,-3.167,-0.55],
      [7.734,4.282,-0.55],
      [7.734,4.282,13.379],
      [6.36,6.134,9.462],
      [9.209,2.294,9.343],
      [-2.47,1.299,6.087],
      [-9.0,-2.276,5.777],
      [-7.519,-6.096,5.73],
      [-1.655,-1.105,13.447],
      [-1.655,-1.105,6.053],
      [-0.956,-3.167,6.024],
      [-0.956,-3.167,9.946],
      [0.39,-2.565,9.693],
      [-2.47,1.299,9.181],
    ],
    faces: [
      [6,4,0],
      [3,1,7],
      [7,2,3],
      [5,6,0],
      [1,3,5],
      [6,5,3],
      [1,9,7],
      [8,7,9],
      [7,8,10],
      [10,2,7],
      [0,12,5],
      [11,5,12],
      [13,0,4],
      [0,13,12],
      [17,15,16],
      [15,17,14],
      [16,6,3],
      [16,18,17],
      [18,16,3],
      [10,3,2],
      [3,10,18],
      [11,19,9],
      [1,5,11],
      [11,9,1],
      [19,11,15],
      [15,14,19],
      [13,4,6],
      [6,16,13],
      [9,19,14],
      [14,8,9],
      [11,12,15],
      [16,15,13],
      [12,13,15],
      [18,14,17],
      [8,18,10],
      [14,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.209,2.299],[6.36,6.139]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.76,0.518],[4.84,6.85,0.518],[7.75,9.76,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.4,
    sill: true,
    ledge: 4.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-10-amsterdam",
  name: "Nieuwendijk 10 (Amsterdam)",
  description: "Nieuwendijk 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02582/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
