// Driehoekstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176868",
  origin: [120704.65,488408.04],
  groundHeight: 43.769,
  groundSamplePoints: [[-9.071,-2.094],[-8.556,-4.179],[-9.586,-0.009],[-10.09,-2.346]],
  groundNapM: 0.779,
  parts: [
  {
    vertices: [
      [9.379,-1.957,-0.55],
      [-6.729,-5.936,-0.55],
      [-8.789,2.403,-0.55],
      [4.435,5.668,-0.55],
      [8.704,1.782,-0.55],
      [8.587,1.653,-0.55],
      [2.003,5.068,-0.55],
      [4.881,5.262,-0.55],
      [-6.729,-5.936,3.493],
      [9.379,-1.957,3.159],
      [8.587,1.653,3.144],
      [-8.789,2.403,3.463],
      [4.435,5.668,6.468],
      [2.003,5.068,3.24],
      [2.003,5.068,5.918],
      [2.688,3.889,3.236],
      [2.688,3.889,5.819],
      [4.881,5.262,6.472],
      [4.881,5.262,3.184],
      [8.704,1.782,3.141],
    ],
    faces: [
      [6,3,7],
      [7,4,5],
      [6,0,1],
      [1,2,6],
      [6,7,5],
      [0,6,5],
      [9,1,0],
      [1,9,8],
      [5,10,0],
      [9,0,10],
      [11,2,1],
      [1,8,11],
      [13,14,12],
      [3,6,13],
      [13,12,3],
      [16,13,15],
      [13,16,14],
      [2,11,13],
      [13,6,2],
      [3,12,18],
      [18,7,3],
      [17,18,12],
      [16,15,18],
      [18,17,16],
      [7,18,19],
      [19,4,7],
      [4,19,5],
      [10,5,19],
      [12,14,16],
      [16,17,12],
      [8,9,15],
      [13,11,15],
      [19,18,10],
      [10,15,9],
      [8,15,11],
      [15,10,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.79,2.399],[-6.73,-5.94]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.634]],
    depth: 0.41,
    arch: 0,
    crown: 3.42,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "driehoekstraat-11-amsterdam",
  name: "Driehoekstraat 11 (Amsterdam)",
  description: "Driehoekstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00822/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003309?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
