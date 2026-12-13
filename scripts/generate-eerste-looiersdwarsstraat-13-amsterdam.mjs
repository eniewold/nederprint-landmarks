// Eerste Looiersdwarsstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170066",
  origin: [120535.07,486913.08],
  groundHeight: 43.576,
  groundSamplePoints: [[-4.908,-2.295],[-5.31,-1.369],[-4.506,-3.222],[-5.871,-2.713]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [-2.901,-3.077,-0.55],
      [-3.063,-3.167,-0.55],
      [-4.472,0.082,-0.55],
      [1.59,3.256,-0.55],
      [2.581,1.37,-0.55],
      [4.46,2.353,-0.55],
      [5.341,0.672,-0.55],
      [-2.756,-3.566,-0.55],
      [2.77,1.469,-0.55],
      [3.505,-0.289,-0.55],
      [-3.063,-3.167,12.835],
      [-2.901,-3.077,12.835],
      [-4.472,0.082,12.827],
      [4.46,2.353,10.139],
      [2.77,1.469,10.027],
      [3.505,-0.289,10.099],
      [5.341,0.672,10.219],
      [2.581,1.37,12.853],
      [1.59,3.256,12.848],
      [2.77,1.469,12.853],
      [3.505,-0.289,12.857],
      [-2.756,-3.566,12.836],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [6,8,5],
      [8,6,9],
      [9,7,0],
      [0,2,4],
      [8,9,4],
      [9,0,4],
      [10,1,0],
      [0,11,10],
      [12,2,1],
      [1,10,12],
      [8,14,5],
      [13,5,14],
      [15,9,6],
      [6,16,15],
      [5,13,6],
      [16,6,13],
      [3,18,4],
      [17,4,18],
      [4,17,14],
      [14,8,4],
      [19,14,17],
      [2,12,3],
      [18,3,12],
      [14,19,15],
      [20,15,19],
      [15,7,9],
      [15,20,21],
      [7,15,21],
      [11,0,7],
      [7,21,11],
      [16,13,14],
      [14,15,16],
      [12,10,11],
      [17,18,12],
      [20,19,17],
      [11,21,20],
      [17,12,11],
      [11,20,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.473,0.095],[-2.866,-3.611]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.18,0.65],[7.19,9.17,0.65],[10.18,12.15,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.79,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-looiersdwarsstraat-13-amsterdam",
  name: "Eerste Looiersdwarsstraat 13 (Amsterdam)",
  description: "Eerste Looiersdwarsstraat 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00510/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
