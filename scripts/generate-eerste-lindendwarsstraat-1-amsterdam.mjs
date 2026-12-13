// Eerste Lindendwarsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172745",
  origin: [120768.13,488128.5],
  groundHeight: 43.339,
  groundSamplePoints: [[-3.927,-1.102],[-4.294,0.245],[-3.56,-2.449],[-4.94,-1.378]],
  groundNapM: 0.349,
  parts: [
  {
    vertices: [
      [-2.4,-1.557,-0.55],
      [-3.358,1.959,-0.55],
      [1.863,3.455,-0.55],
      [3.399,-1.914,-0.55],
      [-1.89,-3.429,-0.55],
      [-2.349,-1.743,-0.55],
      [-2.341,-1.566,-0.55],
      [-2.625,-0.73,-0.55],
      [2.662,0.662,-0.55],
      [1.863,3.455,10.306],
      [-3.358,1.959,10.48],
      [-2.625,-0.73,12.849],
      [2.662,0.662,12.774],
      [-1.89,-3.429,10.266],
      [3.399,-1.914,10.3],
      [-2.4,-1.557,12.058],
      [-2.341,-1.566,12.035],
      [-2.349,-1.743,11.879],
    ],
    faces: [
      [6,0,7],
      [7,1,2],
      [5,3,4],
      [3,5,6],
      [8,7,2],
      [3,6,8],
      [7,8,6],
      [1,10,9],
      [9,2,1],
      [10,1,7],
      [7,11,10],
      [2,9,8],
      [12,8,9],
      [13,4,3],
      [3,14,13],
      [15,7,0],
      [7,15,11],
      [16,0,6],
      [0,16,15],
      [8,12,14],
      [14,3,8],
      [13,5,4],
      [5,13,17],
      [17,6,5],
      [6,17,16],
      [10,11,9],
      [12,9,11],
      [11,15,16],
      [14,12,16],
      [17,13,14],
      [11,16,12],
      [16,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.358,1.947],[-1.891,-3.441]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.97,0.6],[5.05,7.2,0.58],[8.1,10.24,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.88,
    sill: true,
    ledge: 4.49,
    top: {"center":2.79,"width":4.5,"peak":13.27,"eave":10.73,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-lindendwarsstraat-1-amsterdam",
  name: "Eerste Lindendwarsstraat 1 (Amsterdam)",
  description: "Eerste Lindendwarsstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01879/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002551?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
