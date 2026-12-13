// Tweede Anjeliersdwarsstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173137",
  origin: [120566.21,487860.23],
  groundHeight: 43.486,
  groundSamplePoints: [[5.164,1.756],[5.469,0.83],[4.86,2.682],[6.162,2.084]],
  groundNapM: 0.496,
  parts: [
  {
    vertices: [
      [-3.239,-3.192,-0.55],
      [-4.508,0.494,-0.55],
      [3.276,3.175,-0.55],
      [4.495,-0.528,-0.55],
      [-0.034,-2.088,-0.55],
      [-3.898,-1.278,-0.55],
      [3.88,1.342,-0.55],
      [3.88,1.342,10.436],
      [3.276,3.175,7.232],
      [4.495,-0.528,7.536],
      [-4.508,0.494,7.357],
      [-3.239,-3.192,9.939],
      [-0.034,-2.088,7.505],
      [-0.034,-2.088,9.471],
      [-2.028,-0.649,10.459],
      [-2.028,-0.649,9.653],
      [-1.449,-1.067,9.6],
      [-3.898,-1.278,10.466],
      [-3.898,-1.278,9.925],
    ],
    faces: [
      [4,0,5],
      [4,2,6],
      [4,6,3],
      [1,4,5],
      [2,4,1],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [1,10,8],
      [8,2,1],
      [12,0,4],
      [12,13,11],
      [0,12,11],
      [14,15,16],
      [12,16,13],
      [14,18,15],
      [18,14,17],
      [18,5,0],
      [0,11,18],
      [12,4,3],
      [3,9,12],
      [10,1,5],
      [18,17,10],
      [10,5,18],
      [16,15,11],
      [11,13,16],
      [18,11,15],
      [7,14,16],
      [7,12,9],
      [12,7,16],
      [10,17,14],
      [7,8,14],
      [10,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.491,-0.518],[3.273,3.186]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.55,0.72],[3.74,5.19,0.65],[6.2,7.64,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.28,
    sill: false,
    ledge: 3.07,
    top: {"center":1.95,"width":2.82,"peak":10.67,"eave":8.13,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.511,0.504],[-3.243,-3.182]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.7,0.72],[3.89,5.49,0.65],[6.5,8.11,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-anjeliersdwarsstraat-20-amsterdam",
  name: "Tweede Anjeliersdwarsstraat 20 (Amsterdam)",
  description: "Tweede Anjeliersdwarsstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01131/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002567?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
