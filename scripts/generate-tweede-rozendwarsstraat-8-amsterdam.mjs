// Tweede Rozendwarsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240483",
  origin: [120358.09,487302.76],
  groundHeight: 43.423,
  groundSamplePoints: [[5.36,2.117],[4.982,3.123],[5.737,1.11],[6.343,2.485]],
  groundNapM: 0.433,
  parts: [
  {
    vertices: [
      [3.342,3.643,-0.55],
      [4.851,-0.383,-0.55],
      [-3.339,-3.641,-0.55],
      [-3.865,-2.236,-0.55],
      [-4.892,0.298,-0.55],
      [3.106,-1.078,-0.55],
      [-1.481,-2.903,-0.55],
      [-3.011,1.062,-0.55],
      [1.635,2.949,-0.55],
      [4.851,-0.383,9.626],
      [3.342,3.643,9.73],
      [1.635,2.949,12.82],
      [-3.339,-3.641,9.421],
      [-1.481,-2.903,12.763],
      [-3.865,-2.236,9.461],
      [-3.011,1.062,12.806],
      [-4.892,0.298,9.409],
      [3.106,-1.078,12.776],
    ],
    faces: [
      [8,1,5],
      [3,6,2],
      [3,4,7],
      [1,8,0],
      [7,6,3],
      [5,7,8],
      [7,5,6],
      [0,10,9],
      [9,1,0],
      [8,11,10],
      [10,0,8],
      [12,2,6],
      [6,13,12],
      [12,3,2],
      [3,12,14],
      [7,15,8],
      [11,8,15],
      [4,16,7],
      [15,7,16],
      [16,4,3],
      [3,14,16],
      [13,6,5],
      [5,17,13],
      [9,5,1],
      [5,9,17],
      [13,15,16],
      [14,12,13],
      [13,16,14],
      [11,15,17],
      [13,17,15],
      [10,11,9],
      [17,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.85,-0.37],[3.341,3.656]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.47,6.66,0.65],[7.67,9.85,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.49,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-rozendwarsstraat-8-amsterdam",
  name: "Tweede Rozendwarsstraat 8 (Amsterdam)",
  description: "Tweede Rozendwarsstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01388/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002594?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
