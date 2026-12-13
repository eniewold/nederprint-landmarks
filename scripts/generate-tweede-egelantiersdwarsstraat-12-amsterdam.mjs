// Tweede Egelantiersdwarsstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172872",
  origin: [120598.88,487767.03],
  groundHeight: 43.425,
  groundSamplePoints: [[5.796,2.238],[6.306,0.786],[5.285,3.69],[6.786,2.586]],
  groundNapM: 0.435,
  parts: [
  {
    vertices: [
      [5.545,-1.107,-0.55],
      [-4.653,-4.655,-0.55],
      [-5.659,-1.6,-0.55],
      [-3.306,-0.827,-0.55],
      [-4.299,1.996,-0.55],
      [3.502,4.7,-0.55],
      [-2.65,-3.958,-0.55],
      [-3.9,0.862,-0.55],
      [-4.299,1.996,12.909],
      [-3.9,0.862,5.541],
      [-3.9,0.862,12.891],
      [5.545,-1.107,12.836],
      [3.502,4.7,12.929],
      [-3.306,-0.827,5.334],
      [-5.659,-1.6,5.061],
      [-4.653,-4.655,4.682],
      [-2.65,-3.958,4.92],
      [-3.06,1.248,5.655],
      [-3.06,1.248,12.894],
      [-2.65,-3.958,12.814],
    ],
    faces: [
      [6,1,2],
      [7,4,5],
      [3,0,6],
      [6,2,3],
      [3,7,5],
      [0,3,5],
      [9,4,7],
      [9,10,8],
      [4,9,8],
      [5,12,11],
      [11,0,5],
      [4,8,5],
      [12,5,8],
      [2,14,3],
      [13,3,14],
      [13,7,3],
      [7,13,9],
      [15,1,6],
      [6,16,15],
      [15,2,1],
      [2,15,14],
      [10,9,17],
      [17,18,10],
      [16,6,0],
      [16,11,19],
      [11,16,0],
      [19,17,16],
      [17,19,18],
      [14,15,16],
      [17,9,13],
      [13,14,16],
      [16,17,13],
      [8,10,18],
      [11,12,18],
      [18,19,11],
      [8,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.543,-1.114],[3.501,4.694]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.644],[4.21,6.19,0.644],[7.2,9.18,0.644],[10.19,12.17,0.644]],
    depth: 0.41,
    arch: 0,
    crown: 12.81,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-egelantiersdwarsstraat-12-amsterdam",
  name: "Tweede Egelantiersdwarsstraat 12 (Amsterdam)",
  description: "Tweede Egelantiersdwarsstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01178/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002576?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
