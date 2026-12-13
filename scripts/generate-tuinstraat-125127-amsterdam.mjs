// Tuinstraat 125–127 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172867",
  origin: [120569.34,487779.34],
  groundHeight: 43.74,
  groundSamplePoints: [[-2.019,6.269],[-3.356,5.78],[-0.681,6.757],[-2.379,7.255]],
  groundNapM: 0.75,
  parts: [
  {
    vertices: [
      [-4.227,4.012,-0.55],
      [1.123,5.966,-0.55],
      [4.304,-3.945,-0.55],
      [-1.221,-5.962,-0.55],
      [1.123,5.966,11.58],
      [-4.227,4.012,11.611],
      [4.304,-3.945,11.589],
      [-1.221,-5.962,11.621],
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
    line: [[1.119,5.977],[-4.231,4.024]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.61],[3.89,5.56,0.61],[6.57,8.23,0.61],[9.24,10.91,0.61]],
    depth: 0.41,
    arch: 0,
    crown: 11.55,
    sill: false,
    ledge: 3.22,
  },
  {
    line: [[-1.225,-5.95],[4.3,-3.933]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.71,0.624],[3.9,5.56,0.624],[6.57,8.24,0.624],[9.25,10.91,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-125127-amsterdam",
  name: "Tuinstraat 125–127 (Amsterdam)",
  description: "Tuinstraat 125–127 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track38_Sphere_00061/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
