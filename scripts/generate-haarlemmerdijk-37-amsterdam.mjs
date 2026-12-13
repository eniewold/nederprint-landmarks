// Haarlemmerdijk 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253818",
  origin: [121017.56,488357.43],
  groundHeight: 44.143,
  groundSamplePoints: [[-4.632,-4.957],[-3.875,-5.661],[-5.389,-4.253],[-5.347,-5.726]],
  groundNapM: 1.153,
  parts: [
  {
    vertices: [
      [-2.046,-5.2,-0.55],
      [-4.913,-2.215,-0.55],
      [2.24,5.408,-0.55],
      [5.196,2.536,-0.55],
      [-4.913,-2.215,16.66],
      [-2.046,-5.2,16.674],
      [5.196,2.536,16.548],
      [2.24,5.408,16.536],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.197,2.524],[2.241,5.396]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.14,0.72],[4.33,6.45,0.65],[7.46,9.59,0.65],[10.6,12.73,0.65],[13.74,15.87,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 16.51,
    sill: false,
    ledge: 3.66,
  },
  {
    line: [[-5.227,-2.561],[-2.199,-5.376]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.16,0.72],[4.35,6.5,0.65],[7.51,9.66,0.65],[10.67,12.82,0.65],[13.83,15.98,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-37-amsterdam",
  name: "Haarlemmerdijk 37 (Amsterdam)",
  description: "Haarlemmerdijk 37 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00684/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
