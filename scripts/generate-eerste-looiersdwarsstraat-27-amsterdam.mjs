// Eerste Looiersdwarsstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168832",
  origin: [120547.89,486884.42],
  groundHeight: 43.643,
  groundSamplePoints: [[-5.698,-2.815],[-6.113,-1.785],[-5.283,-3.845],[-6.672,-3.207]],
  groundNapM: 0.653,
  parts: [
  {
    vertices: [
      [-3.616,-4.375,-0.55],
      [-5.275,-0.255,-0.55],
      [3.365,4.29,-0.55],
      [5.483,0.411,-0.55],
      [4.174,-0.276,-0.55],
      [2.129,3.639,-0.55],
      [-4.438,-2.331,-0.55],
      [2.129,3.639,6.432],
      [2.129,3.639,2.217],
      [-5.275,-0.255,6.642],
      [3.365,4.29,2.152],
      [5.483,0.411,2.017],
      [4.174,-0.276,2.086],
      [-4.438,-2.331,10.069],
      [-3.616,-4.375,7.306],
      [3.016,1.451,10.05],
      [3.016,1.451,2.158],
      [3.239,0.902,9.307],
      [3.239,0.902,2.143],
      [4.174,-0.276,7.45],
    ],
    faces: [
      [4,0,6],
      [6,1,5],
      [4,2,3],
      [5,4,6],
      [2,4,5],
      [1,9,8],
      [8,5,1],
      [7,8,9],
      [5,8,10],
      [10,2,5],
      [2,10,11],
      [11,3,2],
      [11,4,3],
      [4,11,12],
      [9,1,6],
      [6,13,9],
      [14,6,0],
      [6,14,13],
      [8,7,16],
      [15,16,7],
      [16,15,17],
      [17,18,16],
      [18,17,19],
      [19,12,18],
      [12,0,4],
      [12,19,14],
      [0,12,14],
      [7,9,13],
      [13,15,7],
      [8,16,10],
      [11,10,16],
      [18,12,11],
      [18,11,16],
      [14,19,17],
      [14,15,13],
      [15,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.275,-0.251],[-3.616,-4.371]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.24,0.72],[5.32,7.25,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.89,
    sill: true,
    ledge: 4.76,
    top: {"center":2.22,"width":3.36,"peak":10.28,"eave":7.74,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-looiersdwarsstraat-27-amsterdam",
  name: "Eerste Looiersdwarsstraat 27 (Amsterdam)",
  description: "Eerste Looiersdwarsstraat 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/09/09/TMX7316010203-002306/pano_0002_001152/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
