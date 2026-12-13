// Tweede Egelantiersdwarsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172590",
  origin: [120594.03,487780.62],
  groundHeight: 43.518,
  groundSamplePoints: [[5.919,2.051],[5.546,3.089],[6.292,1.012],[6.907,2.406]],
  groundNapM: 0.528,
  parts: [
  {
    vertices: [
      [3.941,3.668,-0.55],
      [5.398,-0.495,-0.55],
      [-4.001,-3.736,-0.55],
      [-5.305,0.546,-0.55],
      [-3.403,1.188,-0.55],
      [-1.966,-3.034,-0.55],
      [4.615,1.743,-0.55],
      [-1.966,-3.034,7.899],
      [-1.966,-3.034,2.425],
      [5.398,-0.495,7.839],
      [-5.305,0.546,2.353],
      [-4.001,-3.736,2.351],
      [-2.728,-0.795,11.396],
      [-2.728,-0.795,2.423],
      [-3.403,1.188,2.422],
      [-3.403,1.188,8.322],
      [3.941,3.668,8.352],
      [4.615,1.743,11.345],
    ],
    faces: [
      [5,6,1],
      [5,2,3],
      [6,4,0],
      [4,5,3],
      [6,5,4],
      [8,5,1],
      [8,9,7],
      [9,8,1],
      [11,3,2],
      [3,11,10],
      [11,2,5],
      [5,8,11],
      [7,13,8],
      [13,7,12],
      [3,10,4],
      [14,4,10],
      [15,14,13],
      [13,12,15],
      [14,15,16],
      [0,4,14],
      [14,16,0],
      [6,17,9],
      [9,1,6],
      [0,16,6],
      [17,6,16],
      [11,8,13],
      [14,10,13],
      [11,13,10],
      [17,12,7],
      [7,9,17],
      [15,12,16],
      [17,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.395,-0.483],[3.902,3.671]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.81,0.72],[4.0,5.7,0.65],[6.71,8.42,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.06,
    sill: false,
    ledge: 3.33,
    top: {"center":2.21,"width":3.33,"peak":11.45,"eave":8.91,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-egelantiersdwarsstraat-6-amsterdam",
  name: "Tweede Egelantiersdwarsstraat 6 (Amsterdam)",
  description: "Tweede Egelantiersdwarsstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01175/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002576?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
