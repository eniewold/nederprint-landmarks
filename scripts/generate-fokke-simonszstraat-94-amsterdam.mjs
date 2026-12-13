// Fokke Simonszstraat 94 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180055",
  origin: [121517.58,485908.72],
  groundHeight: 43.191,
  groundSamplePoints: [[0.619,4.835],[-0.454,5.0],[1.691,4.669],[0.779,5.872]],
  groundNapM: 0.201,
  parts: [
  {
    vertices: [
      [2.01,-3.721,-0.55],
      [-2.797,-2.978,-0.55],
      [-1.732,3.846,-0.55],
      [2.557,3.182,-0.55],
      [2.276,-0.363,-0.55],
      [-2.292,0.26,-0.55],
      [0.791,3.455,-0.55],
      [2.392,1.111,-0.55],
      [2.557,3.182,13.865],
      [0.791,3.455,11.971],
      [0.791,3.455,13.458],
      [1.665,1.4,13.607],
      [-2.292,0.26,15.007],
      [-2.797,-2.978,11.153],
      [2.01,-3.721,11.07],
      [2.392,1.111,13.77],
      [2.276,-0.363,15.025],
      [-1.732,3.846,11.923],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [6,3,7],
      [5,4,1],
      [7,5,6],
      [5,7,4],
      [9,10,8],
      [3,6,9],
      [9,8,3],
      [10,9,11],
      [13,5,1],
      [5,13,12],
      [14,1,0],
      [1,14,13],
      [3,8,15],
      [15,7,3],
      [7,15,4],
      [16,4,15],
      [2,17,6],
      [9,6,17],
      [17,2,5],
      [5,12,17],
      [4,16,14],
      [14,0,4],
      [8,10,11],
      [11,15,8],
      [12,16,11],
      [9,17,12],
      [15,11,16],
      [11,9,12],
      [14,16,12],
      [12,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.557,3.169],[-1.732,3.832]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.25,0.58],[7.15,8.98,0.58],[9.88,11.72,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.36,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-94-amsterdam",
  name: "Fokke Simonszstraat 94 (Amsterdam)",
  description: "Fokke Simonszstraat 94 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track11_Sphere_00005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
