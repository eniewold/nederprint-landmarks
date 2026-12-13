// Zanddwarsstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171553",
  origin: [121774.05,487046.97],
  groundHeight: 44.134,
  groundSamplePoints: [[4.006,-1.78],[2.879,-3.697],[5.132,0.138],[4.911,-2.311]],
  groundNapM: 1.144,
  parts: [
  {
    vertices: [
      [-1.121,4.888,-0.55],
      [5.095,2.74,-0.55],
      [5.03,2.649,-0.55],
      [0.59,-4.93,-0.55],
      [-4.765,-3.079,-0.55],
      [3.047,-0.735,-0.55],
      [2.363,-1.903,-0.55],
      [5.095,2.74,7.989],
      [-1.121,4.888,8.0],
      [5.03,2.649,7.988],
      [-4.765,-3.079,7.968],
      [0.59,-4.93,7.958],
      [-1.834,-0.193,9.781],
      [-1.834,-0.193,7.979],
      [2.363,-1.903,7.97],
      [2.363,-1.903,9.811],
      [-1.264,1.086,9.841],
      [-1.264,1.086,7.984],
      [3.047,-0.735,7.975],
      [3.047,-0.735,9.869],
    ],
    faces: [
      [4,6,3],
      [6,4,0],
      [0,1,2],
      [6,0,5],
      [0,2,5],
      [0,8,7],
      [7,1,0],
      [1,7,9],
      [9,2,1],
      [10,0,4],
      [0,10,8],
      [11,4,3],
      [4,11,10],
      [12,13,14],
      [14,15,12],
      [6,14,11],
      [11,3,6],
      [12,17,13],
      [17,12,16],
      [2,9,18],
      [18,5,2],
      [17,16,18],
      [19,18,16],
      [18,19,15],
      [6,5,14],
      [18,15,14],
      [18,14,5],
      [11,14,13],
      [9,7,8],
      [17,18,9],
      [10,11,13],
      [17,9,8],
      [10,13,8],
      [17,8,13],
      [16,12,15],
      [15,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.589,-4.931],[5.094,2.739]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.26,0.531],[5.34,7.28,0.531]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.92,
    sill: true,
    ledge: 4.78,
    top: {"center":4.45,"width":7.82,"peak":10.31,"eave":7.77,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zanddwarsstraat-14-amsterdam",
  name: "Zanddwarsstraat 14 (Amsterdam)",
  description: "Zanddwarsstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track21_Sphere_00006/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
