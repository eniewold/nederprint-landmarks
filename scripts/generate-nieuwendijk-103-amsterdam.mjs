// Nieuwendijk 103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249135",
  origin: [121583.1,487739.73],
  groundHeight: 44.985,
  groundSamplePoints: [[-6.741,3.825],[-6.072,4.859],[-7.41,2.791],[-7.623,4.396]],
  groundNapM: 1.995,
  parts: [
  {
    vertices: [
      [-6.92,1.084,-0.55],
      [-4.269,5.145,-0.55],
      [6.761,-0.792,-0.55],
      [4.336,-5.298,-0.55],
      [-6.945,1.01,-0.55],
      [4.336,-5.298,15.163],
      [6.761,-0.792,15.863],
      [-4.269,5.145,15.694],
      [-6.945,1.01,15.017],
      [-6.92,1.084,15.027],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [8,4,3],
      [3,5,8],
      [8,0,4],
      [0,8,9],
      [9,1,0],
      [1,9,7],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.27,5.16],[-6.946,1.024]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.86,0.535],[4.05,5.9,0.535],[6.91,8.76,0.535],[9.77,11.62,0.535],[12.63,14.48,0.535]],
    depth: 0.41,
    arch: 0,
    crown: 15.12,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-103-amsterdam",
  name: "Nieuwendijk 103 (Amsterdam)",
  description: "Nieuwendijk 103 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00031/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
