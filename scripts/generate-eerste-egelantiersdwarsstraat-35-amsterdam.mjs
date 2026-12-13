// Eerste Egelantiersdwarsstraat 3–5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173707",
  origin: [120741.11,487812.87],
  groundHeight: 43.424,
  groundSamplePoints: [[-3.106,-0.951],[-2.24,-3.428],[-3.972,1.526],[-4.097,-1.297]],
  groundNapM: 0.434,
  parts: [
  {
    vertices: [
      [-0.193,-5.187,-0.55],
      [-3.562,4.455,-0.55],
      [-0.244,5.632,-0.55],
      [0.676,3.019,-0.55],
      [0.846,3.074,-0.55],
      [3.719,-4.081,-0.55],
      [1.794,-4.759,-0.55],
      [1.663,-4.416,-0.55],
      [-1.933,5.034,-0.55],
      [0.846,3.074,6.739],
      [0.676,3.019,7.007],
      [3.719,-4.081,6.577],
      [-0.244,5.632,6.887],
      [-1.933,5.034,9.586],
      [1.663,-4.416,9.648],
      [1.794,-4.759,9.651],
      [-3.562,4.455,6.988],
      [-0.193,-5.187,6.631],
    ],
    faces: [
      [7,4,5],
      [5,6,7],
      [3,0,1],
      [3,8,2],
      [4,7,3],
      [3,1,8],
      [0,3,7],
      [3,10,9],
      [9,4,3],
      [4,9,11],
      [11,5,4],
      [2,12,3],
      [10,3,12],
      [8,13,12],
      [12,2,8],
      [14,7,6],
      [6,15,14],
      [11,6,5],
      [6,11,15],
      [17,1,0],
      [1,17,16],
      [17,0,7],
      [7,14,17],
      [1,16,8],
      [13,8,16],
      [14,13,16],
      [16,17,14],
      [10,12,13],
      [11,9,10],
      [14,15,11],
      [10,13,14],
      [14,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.563,4.449],[-0.1,-5.46]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.45,0.609],[4.64,6.8,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 7.44,
    sill: false,
    ledge: 3.97,
  },
  {
    line: [[-0.1,-5.46],[3.718,-4.089]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.41,0.72],[4.6,6.73,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-35-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 3–5 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 3–5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00663/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
