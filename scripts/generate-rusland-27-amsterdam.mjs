// Rusland 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177876",
  origin: [121622.8,487022.62],
  groundHeight: 43.902,
  groundSamplePoints: [[-1.49,-4.658],[-0.116,-5.097],[-2.864,-4.218],[-1.81,-5.658]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [1.67,-4.251,-0.55],
      [-3.468,-2.607,-0.55],
      [-3.539,-2.584,-0.55],
      [-3.826,-2.492,-0.55],
      [-1.668,4.253,-0.55],
      [3.828,2.494,-0.55],
      [0.833,3.453,-0.55],
      [1.392,-4.162,-0.55],
      [-3.826,-2.492,11.152],
      [-3.539,-2.584,11.496],
      [1.392,-4.162,11.622],
      [1.392,-4.162,11.708],
      [1.392,-4.07,11.737],
      [-3.468,-2.607,11.498],
      [-3.468,-2.607,11.582],
      [-3.454,-2.546,11.581],
      [-1.668,4.253,11.699],
      [0.833,3.453,14.697],
      [3.828,2.494,11.161],
      [1.67,-4.251,11.381],
      [-0.412,-1.192,14.588],
    ],
    faces: [
      [7,6,5],
      [5,0,7],
      [4,1,2],
      [2,3,4],
      [1,6,7],
      [6,1,4],
      [8,3,2],
      [2,9,8],
      [10,11,12],
      [9,2,1],
      [13,14,9],
      [9,1,13],
      [13,1,7],
      [7,10,13],
      [13,15,14],
      [8,4,3],
      [4,8,16],
      [4,16,6],
      [17,6,16],
      [6,17,18],
      [18,5,6],
      [5,18,0],
      [19,0,18],
      [19,7,0],
      [10,19,11],
      [7,19,10],
      [15,13,10],
      [15,12,20],
      [12,15,10],
      [15,16,8],
      [15,9,14],
      [16,20,17],
      [9,15,8],
      [20,16,15],
      [17,20,18],
      [19,18,12],
      [12,11,19],
      [12,18,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.827,-2.493],[1.669,-4.251]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.33,0.616],[5.41,7.89,0.58],[8.79,11.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.91,
    sill: true,
    ledge: 4.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "rusland-27-amsterdam",
  name: "Rusland 27 (Amsterdam)",
  description: "Rusland 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track14_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004432?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
