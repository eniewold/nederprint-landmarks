// Korte Koningsstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171323",
  origin: [122047.37,487176.89],
  groundHeight: 44.719,
  groundSamplePoints: [[2.81,2.947],[1.967,3.74],[3.653,2.155],[3.529,3.712]],
  groundNapM: 1.729,
  parts: [
  {
    vertices: [
      [0.2,3.548,-0.55],
      [3.569,0.378,-0.55],
      [-0.228,-3.565,-0.55],
      [-3.561,-0.355,-0.55],
      [3.569,0.378,11.963],
      [0.2,3.548,12.019],
      [-0.228,-3.565,12.033],
      [-3.561,-0.355,12.088],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.57,0.379],[0.2,3.549]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.76,0.65],[6.77,8.53,0.65],[9.54,11.3,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.94,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-26-amsterdam",
  name: "Korte Koningsstraat 26 (Amsterdam)",
  description: "Korte Koningsstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01182/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
