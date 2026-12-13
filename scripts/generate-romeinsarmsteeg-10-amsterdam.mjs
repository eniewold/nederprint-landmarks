// Romeinsarmsteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177241",
  origin: [120962.54,487167.97],
  groundHeight: 43.442,
  groundSamplePoints: [[-0.899,-7.461],[0.468,-7.639],[-2.266,-7.283],[-1.034,-8.502]],
  groundNapM: 0.452,
  parts: [
  {
    vertices: [
      [2.01,-6.463,-0.55],
      [-3.459,-5.752,-0.55],
      [-2.011,6.453,-0.55],
      [3.465,5.804,-0.55],
      [0.626,6.141,-0.55],
      [-0.684,-6.113,-0.55],
      [3.465,5.804,13.856],
      [0.626,6.141,16.972],
      [-3.459,-5.752,13.879],
      [-0.684,-6.113,16.848],
      [2.01,-6.463,13.888],
      [-2.011,6.453,14.154],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.459,-5.767],[2.009,-6.478]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.97,0.594],[5.05,7.36,0.58],[8.26,10.56,0.58],[11.46,13.77,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.41,
    sill: true,
    ledge: 4.49,
    top: {"center":2.76,"width":4.43,"peak":16.85,"eave":14.26,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "romeinsarmsteeg-10-amsterdam",
  name: "Romeinsarmsteeg 10 (Amsterdam)",
  description: "Romeinsarmsteeg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track01_Sphere_00312/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004412?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
