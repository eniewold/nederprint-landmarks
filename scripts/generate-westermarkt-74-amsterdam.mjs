// Westermarkt 74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174225",
  origin: [120709.7,487509.01],
  groundHeight: 44.593,
  groundSamplePoints: [[-0.119,-2.172],[-1.602,-2.09],[1.364,-2.255],[-0.177,-3.221]],
  groundNapM: 1.603,
  parts: [
  {
    vertices: [
      [-2.916,0.997,-0.55],
      [3.014,0.666,-0.55],
      [2.922,-0.981,-0.55],
      [-3.009,-0.653,-0.55],
      [2.922,-0.981,3.121],
      [3.014,0.666,4.103],
      [-3.009,-0.653,3.149],
      [-2.916,0.997,4.132],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.01,-0.66],[2.921,-0.989]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.628]],
    depth: 0.41,
    arch: 0,
    crown: 3.4,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-74-amsterdam",
  name: "Westermarkt 74 (Amsterdam)",
  description: "Westermarkt 74 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track31_Sphere_00103/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
