// Binnen Oranjestraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167809",
  origin: [120950.34,488392.2],
  groundHeight: 44.144,
  groundSamplePoints: [[5.352,-5.011],[6.102,-4.213],[4.602,-5.808],[6.117,-5.73]],
  groundNapM: 1.154,
  parts: [
  {
    vertices: [
      [5.869,-2.488,-0.55],
      [2.869,-5.677,-0.55],
      [-5.872,2.486,-0.55],
      [-2.872,5.673,-0.55],
      [-3.27,0.056,-0.55],
      [-4.682,3.749,-0.55],
      [-0.526,3.483,-0.55],
      [-0.526,3.483,11.322],
      [-0.526,3.483,8.326],
      [-2.085,1.535,8.231],
      [-2.085,1.535,11.273],
      [5.869,-2.488,11.24],
      [-4.682,3.749,3.255],
      [-5.872,2.486,3.19],
      [-4.682,3.749,8.248],
      [-3.591,3.17,3.298],
      [-3.591,3.17,8.252],
      [-2.872,5.673,8.348],
      [-3.27,0.056,11.236],
      [-3.27,0.056,3.282],
      [2.869,-5.677,11.158],
      [-2.085,1.535,3.349],
    ],
    faces: [
      [5,3,6],
      [4,0,1],
      [5,4,2],
      [4,5,6],
      [0,4,6],
      [10,8,9],
      [8,10,7],
      [8,7,11],
      [0,6,8],
      [8,11,0],
      [13,5,2],
      [5,13,12],
      [14,12,15],
      [15,16,14],
      [12,3,5],
      [12,14,17],
      [3,12,17],
      [19,4,1],
      [19,20,18],
      [20,19,1],
      [0,11,20],
      [20,1,0],
      [13,2,4],
      [4,19,13],
      [3,17,8],
      [8,6,3],
      [9,21,19],
      [9,18,10],
      [18,9,19],
      [16,15,21],
      [21,9,16],
      [13,19,15],
      [15,12,13],
      [21,15,19],
      [11,7,10],
      [18,20,10],
      [11,10,20],
      [17,14,16],
      [9,8,16],
      [17,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.869,-5.681],[5.869,-2.491]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.07,0.72],[5.15,7.38,0.58],[8.28,10.5,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.14,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-10-amsterdam",
  name: "Binnen Oranjestraat 10 (Amsterdam)",
  description: "Binnen Oranjestraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02375/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
