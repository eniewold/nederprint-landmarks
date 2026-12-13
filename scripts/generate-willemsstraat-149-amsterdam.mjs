// Willemsstraat 149 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172762",
  origin: [120604.06,488221.17],
  groundHeight: 43.143,
  groundSamplePoints: [[-0.947,3.983],[-2.188,3.688],[0.293,4.279],[-1.191,5.005]],
  groundNapM: 0.153,
  parts: [
  {
    vertices: [
      [3.119,-2.068,-0.55],
      [-1.844,-3.244,-0.55],
      [-3.115,2.09,-0.55],
      [1.847,3.273,-0.55],
      [2.423,0.851,-0.55],
      [-2.539,-0.325,-0.55],
      [-2.539,-0.325,11.876],
      [-1.844,-3.244,7.798],
      [-3.115,2.09,8.314],
      [2.423,0.851,11.868],
      [1.847,3.273,8.298],
      [3.119,-2.068,7.789],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [11,1,0],
      [1,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [7,9,6],
      [9,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.846,3.261],[-3.115,2.079]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.19,0.554],[4.27,5.88,0.554],[6.78,8.4,0.554]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.04,
    sill: true,
    ledge: 3.71,
  },
  {
    line: [[-1.844,-3.255],[3.118,-2.079]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.52,0.554],[5.6,7.82,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-149-amsterdam",
  name: "Willemsstraat 149 (Amsterdam)",
  description: "Willemsstraat 149 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00207/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
