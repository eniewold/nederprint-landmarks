// Buiten Wieringerstraat 2–4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171146",
  origin: [121348.56,488167.95],
  groundHeight: 44.694,
  groundSamplePoints: [[1.685,3.22],[-1.05,4.427],[4.42,2.012],[2.109,4.18]],
  groundNapM: 1.704,
  parts: [
  {
    vertices: [
      [-6.228,0.136,-0.55],
      [-4.331,4.394,-0.55],
      [6.07,-0.185,-0.55],
      [6.19,-0.241,-0.55],
      [5.207,-1.83,-0.55],
      [5.184,-1.883,-0.55],
      [5.493,-2.02,-0.55],
      [3.904,-4.271,-0.55],
      [-5.095,2.678,-0.55],
      [5.184,-1.883,16.492],
      [5.207,-1.83,16.39],
      [-6.228,0.136,11.886],
      [3.904,-4.271,11.819],
      [-5.095,2.678,16.705],
      [6.07,-0.185,13.135],
      [-4.331,4.394,13.411],
      [5.493,-2.02,16.485],
      [6.19,-0.241,13.138],
    ],
    faces: [
      [2,3,4],
      [5,6,7],
      [7,0,8],
      [4,1,2],
      [8,5,7],
      [1,4,8],
      [5,8,4],
      [4,10,5],
      [9,5,10],
      [12,0,7],
      [0,12,11],
      [11,8,0],
      [8,11,13],
      [1,15,14],
      [14,2,1],
      [15,1,8],
      [8,13,15],
      [6,16,12],
      [12,7,6],
      [3,17,4],
      [10,4,17],
      [5,9,16],
      [16,6,5],
      [2,14,3],
      [17,3,14],
      [12,9,13],
      [13,11,12],
      [9,12,16],
      [13,9,15],
      [14,15,10],
      [10,17,14],
      [10,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.903,-4.264],[6.61,-0.431]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.22,0.507],[4.41,6.6,0.507],[7.61,9.79,0.507],[10.8,12.99,0.507]],
    depth: 0.26,
    arch: 0,
    crown: 13.63,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-wieringerstraat-24-amsterdam",
  name: "Buiten Wieringerstraat 2–4 (Amsterdam)",
  description: "Buiten Wieringerstraat 2–4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track16_Sphere_00092/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003038?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
