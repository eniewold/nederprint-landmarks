// Grote Bickersstraat 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240942",
  origin: [121081.65,488654.58],
  groundHeight: 44.495,
  groundSamplePoints: [[4.991,-0.415],[4.865,-1.868],[5.118,1.039],[6.038,-0.506]],
  groundNapM: 1.505,
  parts: [
  {
    vertices: [
      [-3.389,3.224,-0.55],
      [3.899,2.611,-0.55],
      [3.395,-3.202,-0.55],
      [-3.905,-2.629,-0.55],
      [2.581,2.722,-0.55],
      [2.318,-3.118,-0.55],
      [2.581,2.722,13.069],
      [2.581,2.722,12.08],
      [-3.389,3.224,13.21],
      [3.899,2.611,12.05],
      [-3.905,-2.629,13.227],
      [2.318,-3.118,12.16],
      [2.318,-3.118,13.081],
      [3.395,-3.202,12.134],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,8,7],
      [7,4,0],
      [6,7,8],
      [4,7,9],
      [9,1,4],
      [11,3,5],
      [11,12,10],
      [3,11,10],
      [7,6,11],
      [12,11,6],
      [1,9,2],
      [13,2,9],
      [8,0,3],
      [3,10,8],
      [13,5,2],
      [5,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.394,-3.205],[3.899,2.609]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.26,3.52,0.621],[4.71,7.41,0.621],[8.42,11.12,0.621]],
    depth: 0.41,
    arch: 0,
    crown: 12.04,
    sill: false,
    ledge: 4.32,
    top: {"center":2.92,"width":4.76,"peak":16.34,"eave":11.89,"form":"hals","depth":0.17},
  },
  {
    line: [[-3.39,3.222],[-3.905,-2.632]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.11,0.624],[4.3,6.37,0.624],[7.38,9.45,0.624],[10.46,12.53,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-35-amsterdam",
  name: "Grote Bickersstraat 35 (Amsterdam)",
  description: "Grote Bickersstraat 35 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00138/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
