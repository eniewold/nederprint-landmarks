// Valckenierstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181083",
  origin: [122462.99,486109.47],
  groundHeight: 43.249,
  groundSamplePoints: [[-1.369,4.131],[-2.156,3.87],[-0.581,4.391],[-1.698,5.128]],
  groundNapM: 0.259,
  parts: [
  {
    vertices: [
      [2.521,-2.318,-0.55],
      [-0.63,-3.362,-0.55],
      [-2.523,2.332,-0.55],
      [0.626,3.374,-0.55],
      [-0.63,-3.362,2.765],
      [2.521,-2.318,2.78],
      [0.626,3.374,2.79],
      [-2.523,2.332,2.776],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[0.63,3.37],[-2.519,2.328]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.626,-3.365],[2.524,-2.322]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-14-amsterdam",
  name: "Valckenierstraat 14 (Amsterdam)",
  description: "Valckenierstraat 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02672/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
