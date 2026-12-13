// Reguliersdwarsstraat 133 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180152",
  origin: [121502.5,486555.46],
  groundHeight: 44.227,
  groundSamplePoints: [[-0.609,-4.852],[-1.665,-4.61],[-0.843,-5.875],[0.214,-6.117]],
  groundNapM: 1.237,
  parts: [
  {
    vertices: [
      [1.631,4.199,-0.55],
      [1.807,-4.014,-0.55],
      [-2.421,-3.047,-0.55],
      [-1.239,2.093,-0.55],
      [-1.86,2.309,-0.55],
      [-1.59,3.658,-0.55],
      [1.747,-1.206,-0.55],
      [-1.813,-0.405,-0.55],
      [-1.646,2.235,-0.55],
      [1.678,2.016,-0.55],
      [-1.813,-0.405,14.969],
      [-2.421,-3.047,10.769],
      [1.631,4.199,13.184],
      [-1.59,3.658,13.626],
      [1.807,-4.014,10.962],
      [1.678,2.016,13.384],
      [1.678,2.016,10.633],
      [-1.239,2.093,11.298],
      [1.747,-1.206,15.152],
      [-1.646,2.235,11.206],
      [-1.646,2.235,13.767],
      [-1.86,2.309,13.786],
    ],
    faces: [
      [6,1,2],
      [8,4,5],
      [3,0,9],
      [7,6,2],
      [3,8,5],
      [6,7,9],
      [0,3,5],
      [9,7,3],
      [11,7,2],
      [7,11,10],
      [5,13,12],
      [12,0,5],
      [11,2,1],
      [1,14,11],
      [0,12,16],
      [16,9,0],
      [15,16,12],
      [17,3,7],
      [7,10,17],
      [6,18,14],
      [14,1,6],
      [19,8,3],
      [3,17,19],
      [15,19,16],
      [19,15,20],
      [9,16,6],
      [18,6,16],
      [13,5,4],
      [4,21,13],
      [19,4,8],
      [19,20,21],
      [4,19,21],
      [14,18,10],
      [10,11,14],
      [17,10,18],
      [16,19,17],
      [17,18,16],
      [12,13,15],
      [20,15,13],
      [21,20,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.421,-3.052],[1.806,-4.019]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.22,0.72],[5.3,7.67,0.58],[8.57,10.94,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.58,
    sill: true,
    ledge: 4.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-133-amsterdam",
  name: "Reguliersdwarsstraat 133 (Amsterdam)",
  description: "Reguliersdwarsstraat 133 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01685/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
