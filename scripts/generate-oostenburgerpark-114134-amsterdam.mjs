// Oostenburgerpark 114–134 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169763",
  origin: [123562.87,486845.65],
  groundHeight: 44.487,
  groundSamplePoints: [[3.359,6.546],[0.13,8.205],[6.588,4.888],[3.838,7.48]],
  groundNapM: 1.497,
  parts: [
  {
    vertices: [
      [3.705,-8.664,-0.55],
      [-9.209,-2.029,-0.55],
      [-3.72,8.66,-0.55],
      [9.197,2.027,-0.55],
      [-9.209,-2.029,15.076],
      [3.705,-8.664,15.07],
      [9.197,2.027,15.089],
      [-3.72,8.66,15.095],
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
    line: [[9.2,2.029],[-3.716,8.662]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.85,0.655],[4.04,5.87,0.65],[6.88,8.72,0.65],[9.73,11.56,0.65],[12.57,14.41,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 15.05,
    sill: false,
    ledge: 3.37,
  },
  {
    line: [[-9.206,-2.028],[3.709,-8.663]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.84,0.655],[4.03,5.86,0.65],[6.87,8.71,0.65],[9.72,11.55,0.65],[12.56,14.39,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerpark-114134-amsterdam",
  name: "Oostenburgerpark 114–134 (Amsterdam)",
  description: "Oostenburgerpark 114–134 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track43_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001667?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
