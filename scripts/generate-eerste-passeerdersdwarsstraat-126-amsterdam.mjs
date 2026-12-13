// Eerste Passeerdersdwarsstraat 126 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169938",
  origin: [120543.43,486725.13],
  groundHeight: 43.274,
  groundSamplePoints: [[5.958,3.146],[6.399,2.283],[5.516,4.009],[6.893,3.624]],
  groundNapM: 0.284,
  parts: [
  {
    vertices: [
      [3.874,4.253,-0.55],
      [5.64,0.8,-0.55],
      [-4.927,-4.601,-0.55],
      [-5.704,-3.082,-0.55],
      [-3.773,-2.095,-0.55],
      [-4.781,-0.122,-0.55],
      [4.679,2.678,-0.55],
      [-2.881,-3.556,-0.55],
      [-3.968,-1.711,-0.55],
      [5.64,0.8,6.577],
      [4.679,2.678,9.549],
      [-4.781,-0.122,6.764],
      [-3.968,-1.711,5.828],
      [-3.968,-1.711,9.669],
      [-3.773,-2.095,5.832],
      [-5.704,-3.082,5.702],
      [-4.927,-4.601,5.717],
      [-2.881,-3.556,5.853],
      [-2.881,-3.556,6.657],
      [3.874,4.253,6.667],
      [-3.911,-1.682,5.832],
      [-3.911,-1.682,9.669],
    ],
    faces: [
      [6,1,7],
      [4,2,3],
      [8,5,0],
      [4,6,7],
      [2,4,7],
      [6,8,0],
      [8,6,4],
      [6,10,9],
      [9,1,6],
      [12,5,8],
      [12,13,11],
      [5,12,11],
      [3,15,4],
      [14,4,15],
      [15,3,2],
      [2,16,15],
      [16,2,7],
      [7,17,16],
      [17,7,1],
      [17,9,18],
      [9,17,1],
      [5,11,19],
      [19,0,5],
      [13,12,20],
      [20,21,13],
      [12,8,4],
      [4,14,12],
      [0,19,6],
      [10,6,19],
      [18,20,17],
      [20,18,21],
      [11,13,21],
      [10,19,21],
      [11,21,19],
      [10,18,9],
      [18,10,21],
      [15,16,14],
      [20,12,14],
      [17,14,16],
      [17,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.639,0.805],[3.873,4.258]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.03,0.72],[5.11,6.83,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.47,
    sill: true,
    ledge: 4.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-passeerdersdwarsstraat-126-amsterdam",
  name: "Eerste Passeerdersdwarsstraat 126 (Amsterdam)",
  description: "Eerste Passeerdersdwarsstraat 126 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track16_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002556?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
