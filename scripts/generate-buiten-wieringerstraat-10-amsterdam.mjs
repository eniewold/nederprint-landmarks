// Buiten Wieringerstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171149",
  origin: [121340.66,488152.54],
  groundHeight: 44.736,
  groundSamplePoints: [[4.194,-2.268],[3.569,-3.111],[4.82,-1.425],[5.037,-2.894]],
  groundNapM: 1.746,
  parts: [
  {
    vertices: [
      [-2.296,3.235,-0.55],
      [4.058,0.477,-0.55],
      [3.846,0.11,-0.55],
      [3.813,-0.01,-0.55],
      [4.036,-0.107,-0.55],
      [2.348,-2.472,-0.55],
      [1.859,-3.157,-0.55],
      [-4.016,-0.62,-0.55],
      [2.439,-2.345,-0.55],
      [-3.098,1.437,-0.55],
      [3.066,-1.466,-0.55],
      [-4.016,-0.62,10.846],
      [1.859,-3.157,11.005],
      [2.348,-2.472,11.948],
      [3.813,-0.01,11.39],
      [3.846,0.11,11.245],
      [-2.296,3.235,11.078],
      [-3.098,1.437,13.417],
      [4.036,-0.107,11.379],
      [3.066,-1.466,13.334],
      [2.439,-2.345,12.123],
      [4.058,0.477,10.742],
    ],
    faces: [
      [9,6,7],
      [2,0,1],
      [3,4,10],
      [9,8,5],
      [6,9,5],
      [3,0,2],
      [9,3,10],
      [8,9,10],
      [0,3,9],
      [11,7,6],
      [6,12,11],
      [5,13,12],
      [12,6,5],
      [2,15,3],
      [14,3,15],
      [16,0,9],
      [9,17,16],
      [3,14,18],
      [18,4,3],
      [11,9,7],
      [9,11,17],
      [4,18,10],
      [19,10,18],
      [10,19,20],
      [20,8,10],
      [8,20,13],
      [13,5,8],
      [1,21,2],
      [15,2,21],
      [0,16,21],
      [21,1,0],
      [17,20,19],
      [12,17,11],
      [17,12,13],
      [17,13,20],
      [19,18,14],
      [16,17,19],
      [15,21,16],
      [19,14,16],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.859,-3.15],[4.361,0.222]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.25,0.72],[5.33,7.73,0.58],[8.63,11.04,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.68,
    sill: true,
    ledge: 4.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-wieringerstraat-10-amsterdam",
  name: "Buiten Wieringerstraat 10 (Amsterdam)",
  description: "Buiten Wieringerstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track16_Sphere_00096/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003038?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
