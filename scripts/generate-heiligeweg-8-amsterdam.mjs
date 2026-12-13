// Heiligeweg 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175021",
  origin: [121224.63,486789.19],
  groundHeight: 44.008,
  groundSamplePoints: [[2.987,-5.78],[2.233,-6.188],[3.741,-5.372],[3.487,-6.704]],
  groundNapM: 1.018,
  parts: [
  {
    vertices: [
      [-3.856,3.814,-0.55],
      [-0.802,5.37,-0.55],
      [3.854,-3.772,-0.55],
      [0.838,-5.405,-0.55],
      [-2.466,4.522,-0.55],
      [2.474,-4.519,-0.55],
      [-0.802,5.37,9.441],
      [-2.466,4.522,12.182],
      [0.838,-5.405,9.285],
      [2.474,-4.519,12.242],
      [3.854,-3.772,9.941],
      [-3.856,3.814,9.702],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [0,11,4],
      [7,4,11],
      [10,5,2],
      [5,10,9],
      [9,11,8],
      [11,9,7],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.837,-5.409],[3.852,-3.777]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.82,0.72],[4.9,6.95,0.58],[7.85,9.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.54,
    sill: true,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "heiligeweg-8-amsterdam",
  name: "Heiligeweg 8 (Amsterdam)",
  description: "Heiligeweg 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00186/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
