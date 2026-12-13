// Lepelkruisstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180454",
  origin: [122412.68,486228.87],
  groundHeight: 43.894,
  groundSamplePoints: [[-5.481,-1.667],[-5.871,-0.396],[-5.091,-2.937],[-6.485,-1.975]],
  groundNapM: 0.904,
  parts: [
  {
    vertices: [
      [-3.007,-3.685,-0.55],
      [-3.145,-3.389,-0.55],
      [-3.501,-3.527,-0.55],
      [-4.975,1.273,-0.55],
      [3.423,3.806,-0.55],
      [4.958,-1.279,-0.55],
      [-4.975,1.273,13.296],
      [4.683,-0.369,-0.55],
      [4.0,-1.569,-0.55],
      [-3.501,-3.527,13.202],
      [-3.145,-3.389,13.199],
      [-3.007,-3.685,13.192],
      [4.0,-1.569,13.121],
      [4.0,-1.569,14.336],
      [4.958,-1.279,14.491],
      [3.423,3.806,13.21],
      [4.683,-0.369,13.128],
      [4.683,-0.369,14.558],
      [3.749,-0.73,13.137],
      [3.749,-0.73,14.397],
    ],
    faces: [
      [7,5,8],
      [8,0,1],
      [1,2,3],
      [8,4,7],
      [3,8,1],
      [8,3,4],
      [9,3,2],
      [3,9,6],
      [10,2,1],
      [2,10,9],
      [12,0,8],
      [0,12,11],
      [12,8,5],
      [12,14,13],
      [14,12,5],
      [3,6,15],
      [15,4,3],
      [16,17,14],
      [5,7,16],
      [16,14,5],
      [18,19,16],
      [17,16,19],
      [11,1,0],
      [1,11,10],
      [13,18,12],
      [18,13,19],
      [4,15,16],
      [16,7,4],
      [14,17,19],
      [19,13,14],
      [11,12,18],
      [6,9,10],
      [16,15,18],
      [10,11,18],
      [15,6,18],
      [10,18,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.971,1.27],[-3.411,-3.811]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.58,0.576],[4.66,6.69,0.576],[7.59,9.61,0.576],[10.51,12.53,0.576]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.17,
    sill: true,
    ledge: 4.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "lepelkruisstraat-13-amsterdam",
  name: "Lepelkruisstraat 13 (Amsterdam)",
  description: "Lepelkruisstraat 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track31_Sphere_00093/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004165?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
