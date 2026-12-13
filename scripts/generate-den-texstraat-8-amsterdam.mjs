// Den Texstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179441",
  origin: [121367.27,485769.01],
  groundHeight: 44.066,
  groundSamplePoints: [[0.678,8.281],[-0.688,8.414],[2.043,8.148],[0.78,9.326]],
  groundNapM: 1.076,
  parts: [
  {
    vertices: [
      [-2.183,7.207,-0.55],
      [3.278,6.673,-0.55],
      [1.732,-8.649,-0.55],
      [-0.755,-8.398,-0.55],
      [-0.452,-5.39,-0.55],
      [-3.423,-5.09,-0.55],
      [2.004,-5.958,-0.55],
      [-0.459,-5.465,-0.55],
      [3.278,6.673,13.749],
      [-2.183,7.207,13.773],
      [-3.423,-5.09,13.368],
      [-0.452,-5.39,13.355],
      [-0.459,-5.465,13.353],
      [-0.459,-5.465,11.41],
      [2.004,-5.958,10.449],
      [2.004,-5.958,13.333],
      [-0.755,-8.398,9.032],
      [1.732,-8.649,8.267],
    ],
    faces: [
      [4,1,6],
      [6,2,3],
      [4,5,0],
      [6,3,7],
      [1,4,0],
      [6,7,4],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [11,5,4],
      [5,11,10],
      [15,13,14],
      [13,15,12],
      [16,7,3],
      [7,16,13],
      [13,4,7],
      [13,12,11],
      [4,13,11],
      [17,3,2],
      [3,17,16],
      [1,8,14],
      [14,6,1],
      [15,14,8],
      [6,14,17],
      [17,2,6],
      [11,12,15],
      [9,10,11],
      [15,8,11],
      [9,11,8],
      [13,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.277,6.671],[-2.184,7.204]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.75,0.592],[4.83,6.98,0.58],[7.88,10.02,0.58],[10.92,13.07,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.71,
    sill: true,
    ledge: 4.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-8-amsterdam",
  name: "Den Texstraat 8 (Amsterdam)",
  description: "Den Texstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00897/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
