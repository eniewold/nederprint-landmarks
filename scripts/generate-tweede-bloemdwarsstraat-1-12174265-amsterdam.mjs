// Tweede Bloemdwarsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174265",
  origin: [120424.89,487483.75],
  groundHeight: 43.441,
  groundSamplePoints: [[-3.542,-1.287],[-3.064,-2.645],[-4.021,0.071],[-4.533,-1.636]],
  groundNapM: 0.451,
  parts: [
  {
    vertices: [
      [-1.309,-3.564,-0.55],
      [-3.223,1.868,-0.55],
      [1.527,3.558,-0.55],
      [2.06,2.06,-0.55],
      [1.781,1.962,-0.55],
      [3.168,-1.972,-0.55],
      [0.977,-2.751,-0.55],
      [-0.927,2.685,-0.55],
      [2.06,2.06,5.586],
      [1.527,3.558,5.572],
      [1.781,1.962,5.97],
      [-0.927,2.685,8.955],
      [-3.223,1.868,5.703],
      [-1.309,-3.564,5.803],
      [3.168,-1.972,6.021],
      [0.977,-2.751,9.041],
    ],
    faces: [
      [6,0,1],
      [4,7,2],
      [2,3,4],
      [4,5,6],
      [7,6,1],
      [7,4,6],
      [2,9,3],
      [8,3,9],
      [8,4,3],
      [4,8,10],
      [1,12,7],
      [11,7,12],
      [7,11,9],
      [9,2,7],
      [12,1,0],
      [0,13,12],
      [4,10,5],
      [14,5,10],
      [14,6,5],
      [6,14,15],
      [13,0,6],
      [6,15,13],
      [9,11,10],
      [10,8,9],
      [15,14,11],
      [10,11,14],
      [12,15,11],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.226,1.878],[-1.312,-3.554]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.34,0.615],[4.42,5.75,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.39,
    sill: true,
    ledge: 3.86,
  },
  {
    line: [[3.164,-1.963],[1.778,1.971]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.49,0.72],[4.57,5.99,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-bloemdwarsstraat-1-12174265-amsterdam",
  name: "Tweede Bloemdwarsstraat 1 (Amsterdam)",
  description: "Tweede Bloemdwarsstraat 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00601/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002569?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
