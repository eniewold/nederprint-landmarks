// Goudsbloemstraat 68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173320",
  origin: [120772.02,488224.1],
  groundHeight: 43.426,
  groundSamplePoints: [[1.196,-5.034],[2.62,-4.712],[-0.228,-5.356],[1.428,-6.058]],
  groundNapM: 0.436,
  parts: [
  {
    vertices: [
      [3.748,-3.062,-0.55],
      [-1.95,-4.349,-0.55],
      [-3.745,3.037,-0.55],
      [1.929,4.416,-0.55],
      [-1.95,-4.349,10.911],
      [3.748,-3.062,10.959],
      [1.929,4.416,11.205],
      [-3.745,3.037,11.153],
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
    line: [[-1.95,-4.361],[3.747,-3.073]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.97,0.621],[5.05,7.2,0.58],[8.1,10.26,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.9,
    sill: true,
    ledge: 4.49,
  },
  {
    line: [[1.928,4.405],[-3.745,3.025]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.06,0.621],[5.14,7.36,0.58],[8.26,10.47,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-68-amsterdam",
  name: "Goudsbloemstraat 68 (Amsterdam)",
  description: "Goudsbloemstraat 68 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01516/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
