// Laurierstraat 55–57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169599",
  origin: [120514.75,487254.28],
  groundHeight: 43.81,
  groundSamplePoints: [[-2.295,5.539],[-4.35,4.671],[-0.24,6.406],[-2.703,6.506]],
  groundNapM: 0.82,
  parts: [
  {
    vertices: [
      [-5.879,2.547,-0.55],
      [2.34,6.016,-0.55],
      [5.893,-2.621,-0.55],
      [-2.358,-6.014,-0.55],
      [2.813,4.869,-0.55],
      [-3.575,3.519,-0.55],
      [-3.575,3.519,11.161],
      [-3.575,3.519,8.653],
      [-5.879,2.547,11.149],
      [2.34,6.016,8.646],
      [-2.358,-6.014,11.119],
      [5.893,-2.621,11.164],
      [2.813,4.869,11.19],
      [2.813,4.869,9.041],
    ],
    faces: [
      [5,2,3],
      [3,0,5],
      [5,1,4],
      [2,5,4],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [10,3,2],
      [2,11,10],
      [10,0,3],
      [0,10,8],
      [7,6,13],
      [12,13,6],
      [1,9,4],
      [13,4,9],
      [13,12,11],
      [2,4,13],
      [13,11,2],
      [9,7,13],
      [8,10,6],
      [12,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.34,6.03],[-5.88,2.56]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.649],[3.9,5.51,0.649],[6.52,8.13,0.649]],
    depth: 0.41,
    arch: 0,
    crown: 8.77,
    sill: false,
    ledge: 3.23,
  },
  {
    line: [[-2.358,-6.002],[5.893,-2.607]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.59,0.649],[3.78,5.33,0.649],[6.34,7.89,0.649],[8.9,10.45,0.649]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-5557-amsterdam",
  name: "Laurierstraat 55–57 (Amsterdam)",
  description: "Laurierstraat 55–57 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01511/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
