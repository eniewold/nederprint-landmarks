// Oudekerksplein 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165089",
  origin: [121699.28,487543.89],
  groundHeight: 44.478,
  groundSamplePoints: [[-3.863,0.734],[-5.47,-2.626],[-2.257,4.094],[-4.811,1.187]],
  groundNapM: 1.488,
  parts: [
  {
    vertices: [
      [-1.125,-6.988,-0.55],
      [-5.77,-6.38,-0.55],
      [0.568,6.875,-0.55],
      [2.797,5.74,-0.55],
      [4.213,8.524,-0.55],
      [6.012,7.649,-0.55],
      [-0.87,-7.438,-0.55],
      [-1.305,-7.361,-0.55],
      [3.245,1.583,-0.55],
      [-1.06,3.47,-0.55],
      [4.213,8.524,3.444],
      [2.797,5.74,3.412],
      [6.012,7.649,3.468],
      [3.245,1.583,3.404],
      [0.568,6.875,3.382],
      [-0.87,-7.438,9.021],
      [3.245,1.583,9.002],
      [-1.125,-6.988,9.008],
      [-1.305,-7.361,9.009],
      [-5.77,-6.38,8.878],
      [-1.06,3.47,8.863],
      [-1.06,3.47,3.346],
    ],
    faces: [
      [3,4,5],
      [0,8,6],
      [6,7,0],
      [0,1,9],
      [9,2,3],
      [8,3,5],
      [8,9,3],
      [9,8,0],
      [11,4,3],
      [4,11,10],
      [4,10,5],
      [12,5,10],
      [5,12,13],
      [13,8,5],
      [2,14,3],
      [11,3,14],
      [13,16,15],
      [6,8,13],
      [13,15,6],
      [17,0,7],
      [7,18,17],
      [19,1,0],
      [0,17,19],
      [21,9,1],
      [21,19,20],
      [19,21,1],
      [21,2,9],
      [2,21,14],
      [18,7,6],
      [6,15,18],
      [21,20,13],
      [16,13,20],
      [18,15,17],
      [20,19,17],
      [16,17,15],
      [16,20,17],
      [11,14,21],
      [12,10,11],
      [11,21,13],
      [13,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.859,-6.568],[-0.87,-7.441]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.551],[4.2,5.76,0.551],[6.66,8.22,0.551]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-18-amsterdam",
  name: "Oudekerksplein 18 (Amsterdam)",
  description: "Oudekerksplein 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track12_Sphere_00006/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
