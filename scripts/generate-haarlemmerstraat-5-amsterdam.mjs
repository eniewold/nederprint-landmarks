// Haarlemmerstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171107",
  origin: [121405.82,488046.03],
  groundHeight: 45.459,
  groundSamplePoints: [[6.473,9.244],[5.46,10.202],[7.486,8.287],[7.195,10.007]],
  groundNapM: 2.469,
  parts: [
  {
    vertices: [
      [3.521,10.174,-0.55],
      [7.62,6.413,-0.55],
      [-3.074,-9.522,-0.55],
      [-8.036,-7.282,-0.55],
      [-2.502,1.077,-0.55],
      [1.47,-2.75,-0.55],
      [3.521,10.174,11.419],
      [-2.502,1.077,3.155],
      [-2.502,1.077,11.493],
      [0.088,-0.478,3.169],
      [0.088,-0.478,11.553],
      [-8.036,-7.282,2.757],
      [7.62,6.413,11.535],
      [-3.074,-9.522,2.806],
      [1.47,-2.75,3.13],
      [1.47,-2.75,11.61],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [10,9,14],
      [14,15,10],
      [1,12,14],
      [14,5,1],
      [15,14,12],
      [5,14,13],
      [13,2,5],
      [6,8,10],
      [15,12,10],
      [6,10,12],
      [7,11,9],
      [14,9,13],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.572,6.348],[3.52,10.179]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.16,0.6],[5.24,7.55,0.58],[8.45,10.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.4,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-5-amsterdam",
  name: "Haarlemmerstraat 5 (Amsterdam)",
  description: "Haarlemmerstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02211/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
