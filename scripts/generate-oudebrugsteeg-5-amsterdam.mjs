// Oudebrugsteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172033",
  origin: [121654.65,487596.38],
  groundHeight: 45.076,
  groundSamplePoints: [[3.287,4.4],[2.056,5.201],[4.518,3.599],[3.86,5.28]],
  groundNapM: 2.086,
  parts: [
  {
    vertices: [
      [0.09,4.874,-0.55],
      [5.012,1.67,-0.55],
      [-0.001,-4.824,-0.55],
      [-5.049,-1.682,-0.55],
      [1.752,3.792,-0.55],
      [2.784,3.12,-0.55],
      [3.827,2.442,-0.55],
      [-0.001,-4.824,11.921],
      [5.012,1.67,11.742],
      [1.752,3.792,11.744],
      [0.09,4.874,11.745],
      [-5.049,-1.682,11.926],
      [3.827,2.442,11.743],
      [2.784,3.12,13.748],
      [1.514,1.518,13.431],
      [1.514,1.518,11.788],
      [1.726,1.523,11.785],
      [1.726,1.523,13.716],
      [1.498,3.389,11.755],
      [3.211,1.558,11.766],
    ],
    faces: [
      [2,4,5],
      [2,6,1],
      [4,2,3],
      [4,3,0],
      [2,5,6],
      [1,8,2],
      [7,2,8],
      [0,10,9],
      [9,4,0],
      [10,0,3],
      [3,11,10],
      [6,12,8],
      [8,1,6],
      [7,3,2],
      [3,7,11],
      [5,13,12],
      [12,6,5],
      [14,15,16],
      [16,17,14],
      [15,14,18],
      [17,16,19],
      [4,9,5],
      [13,5,9],
      [8,12,19],
      [11,7,15],
      [9,10,18],
      [19,16,7],
      [8,19,7],
      [18,10,15],
      [16,15,7],
      [11,15,10],
      [12,13,17],
      [17,19,12],
      [13,9,18],
      [13,14,17],
      [14,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.012,1.666],[0.089,4.871]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.26,0.624],[5.34,7.76,0.58],[8.66,11.07,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.71,
    sill: true,
    ledge: 4.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-5-amsterdam",
  name: "Oudebrugsteeg 5 (Amsterdam)",
  description: "Oudebrugsteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track11_Sphere_00007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
