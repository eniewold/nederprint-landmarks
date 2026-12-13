// Grote Bickersstraat 299–303 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176266",
  origin: [121095.83,488822.25],
  groundHeight: 44.804,
  groundSamplePoints: [[5.674,-0.47],[5.626,-1.541],[5.722,0.601],[6.723,-0.517]],
  groundNapM: 1.814,
  parts: [
  {
    vertices: [
      [-4.654,-1.626,-0.55],
      [-4.277,2.464,-0.55],
      [4.569,1.722,-0.55],
      [4.23,-2.549,-0.55],
      [-4.277,2.464,12.377],
      [-4.654,-1.626,12.31],
      [4.569,1.722,12.463],
      [4.23,-2.549,12.394],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.229,-2.551],[4.421,1.732]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.91,0.72],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.73,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[-4.278,2.461],[-4.654,-1.628]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.89,0.72],[4.08,5.93,0.65],[6.94,8.79,0.65],[9.8,11.65,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-299303-amsterdam",
  name: "Grote Bickersstraat 299–303 (Amsterdam)",
  description: "Grote Bickersstraat 299–303 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00334/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
