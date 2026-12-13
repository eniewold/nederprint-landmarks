// Amstelveld 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178781",
  origin: [121696.16,486161.31],
  groundHeight: 43.716,
  groundSamplePoints: [[-7.775,-2.18],[-7.356,-3.606],[-8.194,-0.753],[-6.767,-1.884]],
  groundNapM: 0.726,
  parts: [
  {
    vertices: [
      [6.273,-1.275,-0.55],
      [-4.633,-4.356,-0.55],
      [-6.31,1.35,-0.55],
      [4.807,4.303,-0.55],
      [-4.633,-4.356,12.882],
      [6.273,-1.275,12.845],
      [4.807,4.303,12.692],
      [-6.31,1.35,12.725],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-6.31,1.35],[-4.634,-4.357]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.44,0.629],[4.52,6.44,0.58],[7.34,9.26,0.58],[10.16,12.07,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.71,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstelveld-17-amsterdam",
  name: "Amstelveld 17 (Amsterdam)",
  description: "Amstelveld 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track09_Sphere_00076/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002706?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
