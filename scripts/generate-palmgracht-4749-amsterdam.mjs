// Palmgracht 47–49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172532",
  origin: [120701.06,488337.13],
  groundHeight: 43.528,
  groundSamplePoints: [[6.207,1.438],[6.501,0.326],[5.914,2.551],[7.223,1.706]],
  groundNapM: 0.538,
  parts: [
  {
    vertices: [
      [-6.126,0.765,-0.55],
      [4.315,3.329,-0.55],
      [5.489,-1.12,-0.55],
      [-3.174,-3.242,-0.55],
      [-3.627,-1.303,-0.55],
      [-5.525,-1.747,-0.55],
      [-2.522,-3.083,-0.55],
      [-3.659,1.372,-0.55],
      [-3.659,1.372,9.039],
      [-6.126,0.765,8.937],
      [4.315,3.329,11.722],
      [-3.659,1.372,11.658],
      [-5.525,-1.747,8.924],
      [-3.627,-1.303,9.002],
      [5.489,-1.12,11.72],
      [-2.522,-3.083,11.655],
      [-2.522,-3.083,9.018],
      [-3.174,-3.242,8.991],
    ],
    faces: [
      [6,3,4],
      [4,5,0],
      [6,7,1],
      [1,2,6],
      [7,4,0],
      [7,6,4],
      [0,9,7],
      [8,7,9],
      [8,11,10],
      [1,7,8],
      [8,10,1],
      [12,0,5],
      [0,12,9],
      [12,5,4],
      [4,13,12],
      [1,10,14],
      [14,2,1],
      [16,6,2],
      [16,14,15],
      [14,16,2],
      [17,4,3],
      [4,17,13],
      [15,8,16],
      [8,15,11],
      [17,3,6],
      [6,16,17],
      [14,10,15],
      [11,15,10],
      [9,12,13],
      [17,16,13],
      [8,9,13],
      [8,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.489,-1.131],[4.315,3.319]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.62,0.65],[6.63,8.33,0.65],[9.34,11.04,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.68,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-4749-amsterdam",
  name: "Palmgracht 47–49 (Amsterdam)",
  description: "Palmgracht 47–49 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01072/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
