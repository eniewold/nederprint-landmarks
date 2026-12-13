// Eerste Goudsbloemdwarsstraat 17–19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177561",
  origin: [120859.39,488204.05],
  groundHeight: 43.392,
  groundSamplePoints: [[-3.554,-0.832],[-3.124,-2.716],[-3.985,1.052],[-4.578,-1.066]],
  groundNapM: 0.402,
  parts: [
  {
    vertices: [
      [-3.099,3.247,-0.55],
      [1.352,4.322,-0.55],
      [3.114,-3.22,-0.55],
      [-1.377,-4.288,-0.55],
      [1.352,4.322,11.982],
      [-3.099,3.247,12.184],
      [3.114,-3.22,12.103],
      [-1.377,-4.288,12.307],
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
    line: [[-3.099,3.237],[-1.377,-4.299]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.588],[4.05,5.86,0.588],[6.87,8.69,0.588],[9.7,11.52,0.588]],
    depth: 0.41,
    arch: 0,
    crown: 12.16,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-goudsbloemdwarsstraat-1719-amsterdam",
  name: "Eerste Goudsbloemdwarsstraat 17–19 (Amsterdam)",
  description: "Eerste Goudsbloemdwarsstraat 17–19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01814/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
