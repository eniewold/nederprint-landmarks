// Czaar Peterstraat 72–74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185410",
  origin: [123762.2,486929.45],
  groundHeight: 43.868,
  groundSamplePoints: [[-4.046,3.997],[-3.332,4.713],[-4.761,3.28],[-4.79,4.738]],
  groundNapM: 0.878,
  parts: [
  {
    vertices: [
      [-4.519,1.612,-0.55],
      [-1.661,4.479,-0.55],
      [4.8,-2.09,-0.55],
      [3.338,-3.541,-0.55],
      [2.531,-2.718,-0.55],
      [1.119,-4.12,-0.55],
      [-1.724,-1.23,-0.55],
      [1.17,1.601,-0.55],
      [4.085,-1.362,-0.55],
      [2.578,-2.767,-0.55],
      [-4.519,1.612,13.122],
      [-1.724,-1.23,16.86],
      [1.119,-4.12,12.706],
      [2.578,-2.767,12.682],
      [3.338,-3.541,12.699],
      [-1.661,4.479,13.136],
      [1.17,1.601,16.921],
      [4.8,-2.09,12.679],
      [2.531,-2.718,12.752],
      [4.085,-1.362,12.662],
    ],
    faces: [
      [7,0,1],
      [3,8,2],
      [8,3,9],
      [4,5,6],
      [0,7,6],
      [4,8,9],
      [4,6,7],
      [8,4,7],
      [10,0,6],
      [6,11,10],
      [12,6,5],
      [6,12,11],
      [13,9,3],
      [3,14,13],
      [10,1,0],
      [1,10,15],
      [1,15,7],
      [16,7,15],
      [17,3,2],
      [3,17,14],
      [12,5,4],
      [4,18,12],
      [7,16,19],
      [19,8,7],
      [13,4,9],
      [4,13,18],
      [8,19,2],
      [17,2,19],
      [10,11,16],
      [16,15,10],
      [11,12,18],
      [19,16,18],
      [18,13,19],
      [11,18,16],
      [13,14,19],
      [17,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.661,4.477],[-4.519,1.61]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.58,0.65],[7.59,9.76,0.65],[10.77,12.94,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.58,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-7274-amsterdam",
  name: "Czaar Peterstraat 72–74 (Amsterdam)",
  description: "Czaar Peterstraat 72–74 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track22_Sphere_00107/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
