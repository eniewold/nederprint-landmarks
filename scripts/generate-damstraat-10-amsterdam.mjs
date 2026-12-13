// Damstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179179",
  origin: [121437.71,487266.68],
  groundHeight: 44.721,
  groundSamplePoints: [[2.29,4.372],[1.432,4.819],[3.147,3.924],[2.775,5.303]],
  groundNapM: 1.731,
  parts: [
  {
    vertices: [
      [-0.054,4.058,-0.55],
      [3.377,2.269,-0.55],
      [0.061,-4.079,-0.55],
      [-3.377,-2.299,-0.55],
      [2.741,1.051,-0.55],
      [-0.72,2.784,-0.55],
      [1.079,3.468,-0.55],
      [2.199,2.883,-0.55],
      [2.741,1.051,13.14],
      [3.377,2.269,10.917],
      [-0.72,2.784,13.098],
      [-0.72,2.784,13.038],
      [-3.377,-2.299,13.172],
      [-0.054,4.058,10.701],
      [0.061,-4.079,13.214],
      [2.199,2.883,11.32],
      [2.199,2.883,13.107],
      [1.905,1.719,13.125],
      [1.079,3.468,11.076],
      [1.079,3.468,13.093],
      [0.658,2.684,12.518],
      [0.658,2.684,13.105],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [5,0,6],
      [4,7,1],
      [7,5,6],
      [4,5,7],
      [1,9,4],
      [8,4,9],
      [11,5,3],
      [11,12,10],
      [12,11,3],
      [13,0,5],
      [5,11,13],
      [12,3,2],
      [2,14,12],
      [4,8,2],
      [14,2,8],
      [16,17,15],
      [18,19,15],
      [7,6,18],
      [16,15,19],
      [15,7,18],
      [19,18,20],
      [20,21,19],
      [11,10,21],
      [21,20,11],
      [0,13,6],
      [18,6,13],
      [7,15,9],
      [9,1,7],
      [16,19,21],
      [14,8,17],
      [10,12,17],
      [17,16,21],
      [14,17,12],
      [17,21,10],
      [11,20,13],
      [18,13,20],
      [17,8,15],
      [9,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.38,2.28],[-0.05,4.07]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.76,0.72],[3.95,5.66,0.65],[6.67,8.39,0.65],[9.4,11.12,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.76,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-10-amsterdam",
  name: "Damstraat 10 (Amsterdam)",
  description: "Damstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02271/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
