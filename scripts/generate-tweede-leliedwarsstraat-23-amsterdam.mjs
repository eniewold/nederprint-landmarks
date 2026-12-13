// Tweede Leliedwarsstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571514",
  origin: [120539.61,487587.66],
  groundHeight: 43.671,
  groundSamplePoints: [[-7.76,-2.784],[-8.1,-1.842],[-7.419,-3.727],[-8.747,-3.141]],
  groundNapM: 0.681,
  parts: [
  {
    vertices: [
      [5.828,4.206,-0.55],
      [7.181,0.432,-0.55],
      [-5.806,-4.22,-0.55],
      [-7.168,-0.451,-0.55],
      [2.178,2.898,-0.55],
      [3.409,-0.918,-0.55],
      [-6.571,-2.101,-0.55],
      [5.828,4.206,7.912],
      [2.178,2.898,4.38],
      [2.415,1.4,14.259],
      [2.415,1.4,4.077],
      [2.178,2.898,12.054],
      [-6.571,-2.101,14.234],
      [-5.806,-4.22,10.619],
      [-7.168,-0.451,11.624],
      [7.181,0.432,7.788],
      [2.587,0.307,12.522],
      [2.587,0.307,3.855],
      [3.409,-0.918,10.211],
      [3.409,-0.918,4.139],
    ],
    faces: [
      [4,0,1],
      [5,2,6],
      [6,3,4],
      [4,1,5],
      [5,6,4],
      [4,8,0],
      [7,0,8],
      [8,11,10],
      [9,10,11],
      [13,6,2],
      [6,13,12],
      [3,14,8],
      [8,4,3],
      [11,8,14],
      [0,7,15],
      [15,1,0],
      [14,3,6],
      [6,12,14],
      [10,9,16],
      [16,17,10],
      [17,16,18],
      [18,19,17],
      [19,5,1],
      [1,15,19],
      [19,2,5],
      [19,18,13],
      [2,19,13],
      [11,14,12],
      [12,9,11],
      [7,10,15],
      [7,8,10],
      [19,15,17],
      [17,15,10],
      [13,18,16],
      [13,9,12],
      [9,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.171,-0.441],[-5.809,-4.21]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.1,0.72],[4.29,6.07,0.65],[7.08,8.86,0.65],[9.87,11.65,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.01,
    sill: false,
    ledge: 3.34,
    top: {"center":2.0,"width":2.93,"peak":17.33,"eave":11.86,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-leliedwarsstraat-23-amsterdam",
  name: "Tweede Leliedwarsstraat 23 (Amsterdam)",
  description: "Tweede Leliedwarsstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00231/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002587?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
