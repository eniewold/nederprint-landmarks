// Nieuwebrugsteeg 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177881",
  origin: [121831.28,487674.51],
  groundHeight: 44.505,
  groundSamplePoints: [[-3.884,-2.8],[-3.354,-3.428],[-4.414,-2.172],[-4.686,-3.477]],
  groundNapM: 1.515,
  parts: [
  {
    vertices: [
      [1.894,3.233,-0.55],
      [3.838,0.613,-0.55],
      [-1.791,-3.183,-0.55],
      [-3.912,-0.67,-0.55],
      [3.838,0.613,8.348],
      [1.894,3.233,8.387],
      [-1.791,-3.183,8.243],
      [-3.912,-0.67,8.279],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.912,-0.673],[-1.792,-3.186]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.41,0.72],[5.49,7.58,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.22,
    sill: true,
    ledge: 4.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwebrugsteeg-23-amsterdam",
  name: "Nieuwebrugsteeg 23 (Amsterdam)",
  description: "Nieuwebrugsteeg 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track02_Sphere_00025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003868?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
