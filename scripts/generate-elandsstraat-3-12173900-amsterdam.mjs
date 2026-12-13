// Elandsstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173900",
  origin: [120605.43,487106.86],
  groundHeight: 43.679,
  groundSamplePoints: [[-3.814,-1.6],[-5.892,3.485],[-1.736,-6.685],[-4.786,-1.997]],
  groundNapM: 0.689,
  parts: [
  {
    vertices: [
      [-1.868,11.414,-0.55],
      [-1.897,11.483,-0.55],
      [-1.73,11.566,-0.55],
      [6.824,-9.365,-0.55],
      [1.593,-11.245,-0.55],
      [-6.706,9.066,-0.55],
      [1.593,-11.245,12.159],
      [6.824,-9.365,12.153],
      [-1.897,11.483,12.279],
      [-1.868,11.414,12.279],
      [-1.73,11.566,12.279],
      [-6.706,9.066,12.281],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [3,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,10],
      [10,2,1],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,9],
      [9,0,5],
      [10,8,9],
      [6,7,11],
      [9,11,7],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.731,11.55],[-6.72,9.08]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.599],[4.07,5.9,0.599],[6.91,8.75,0.599],[9.76,11.6,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 12.24,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-3-12173900-amsterdam",
  name: "Elandsstraat 3 (Amsterdam)",
  description: "Elandsstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track21_Sphere_00118/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
