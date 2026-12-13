// Prinsenstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177544",
  origin: [120968.54,487881.48],
  groundHeight: 44.356,
  groundSamplePoints: [[-2.086,-3.611],[-3.144,-2.988],[-1.027,-4.235],[-2.618,-4.516]],
  groundNapM: 1.366,
  parts: [
  {
    vertices: [
      [0.716,-3.688,-0.55],
      [-3.519,-1.194,-0.55],
      [-0.754,3.668,-0.55],
      [3.528,1.253,-0.55],
      [0.194,-3.38,-0.55],
      [3.094,1.499,-0.55],
      [-1.678,-2.277,-0.55],
      [1.039,2.657,-0.55],
      [1.039,2.657,11.341],
      [-0.754,3.668,9.21],
      [-3.519,-1.194,9.125],
      [-1.678,-2.277,11.336],
      [0.716,-3.688,6.943],
      [3.528,1.253,7.063],
      [0.194,-3.38,6.894],
      [0.194,-3.38,9.255],
      [3.094,1.499,7.024],
      [3.094,1.499,9.081],
    ],
    faces: [
      [5,3,0],
      [1,7,6],
      [7,1,2],
      [4,5,0],
      [5,6,7],
      [6,5,4],
      [2,9,7],
      [8,7,9],
      [10,1,6],
      [6,11,10],
      [3,13,12],
      [12,0,3],
      [10,2,1],
      [2,10,9],
      [14,4,0],
      [0,12,14],
      [16,17,14],
      [15,14,17],
      [5,16,3],
      [13,3,16],
      [14,6,4],
      [14,15,11],
      [6,14,11],
      [7,8,16],
      [16,5,7],
      [17,16,8],
      [11,8,10],
      [9,10,8],
      [14,12,16],
      [13,16,12],
      [11,15,17],
      [17,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.518,-1.201],[0.717,-3.695]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.41,0.534],[4.49,6.25,0.534],[7.15,8.92,0.534]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.56,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-4-amsterdam",
  name: "Prinsenstraat 4 (Amsterdam)",
  description: "Prinsenstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track37_Sphere_00008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
