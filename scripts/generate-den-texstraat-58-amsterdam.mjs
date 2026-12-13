// Den Texstraat 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179093",
  origin: [121532.33,485755.55],
  groundHeight: 44.05,
  groundSamplePoints: [[0.528,5.203],[-0.798,5.338],[1.855,5.069],[0.634,6.248]],
  groundNapM: 1.06,
  parts: [
  {
    vertices: [
      [2.266,-4.132,-0.55],
      [-3.04,-3.596,-0.55],
      [-2.26,4.131,-0.55],
      [3.046,3.594,-0.55],
      [-3.04,-3.596,13.484],
      [2.266,-4.132,13.471],
      [3.046,3.594,13.571],
      [-2.26,4.131,13.585],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.045,3.591],[-2.261,4.129]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.7,0.578],[4.78,6.88,0.578],[7.78,9.89,0.578],[10.79,12.89,0.578]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.53,
    sill: true,
    ledge: 4.22,
  },
  {
    line: [[-3.04,-3.598],[2.266,-4.134]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.67,0.578],[4.75,6.83,0.578],[7.73,9.82,0.578],[10.72,12.8,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-58-amsterdam",
  name: "Den Texstraat 58 (Amsterdam)",
  description: "Den Texstraat 58 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track07_Sphere_00109/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
