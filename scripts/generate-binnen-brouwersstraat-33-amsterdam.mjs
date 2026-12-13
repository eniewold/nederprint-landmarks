// Binnen Brouwersstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179928",
  origin: [121185.7,488117.72],
  groundHeight: 44.545,
  groundSamplePoints: [[-5.322,2.293],[-4.776,3.243],[-5.868,1.344],[-6.232,2.817]],
  groundNapM: 1.555,
  parts: [
  {
    vertices: [
      [-3.06,3.513,-0.55],
      [5.149,0.32,-0.55],
      [3.156,-3.551,-0.55],
      [-5.241,-0.284,-0.55],
      [4.296,-1.336,-0.55],
      [1.107,-2.754,-0.55],
      [5.149,0.32,9.645],
      [-3.06,3.513,9.679],
      [-5.241,-0.284,9.541],
      [1.107,-2.754,6.637],
      [1.107,-2.754,9.515],
      [1.673,-0.903,6.853],
      [1.673,-0.903,9.578],
      [3.156,-3.551,6.958],
      [4.296,-1.336,7.3],
      [4.296,-1.336,9.586],
    ],
    faces: [
      [5,1,4],
      [4,2,5],
      [5,3,0],
      [1,5,0],
      [0,7,6],
      [6,1,0],
      [9,3,5],
      [9,10,8],
      [3,9,8],
      [11,12,10],
      [10,9,11],
      [8,0,3],
      [0,8,7],
      [9,5,2],
      [2,13,9],
      [12,11,14],
      [14,15,12],
      [1,6,14],
      [14,4,1],
      [15,14,6],
      [4,14,13],
      [13,2,4],
      [8,10,12],
      [6,7,12],
      [12,15,6],
      [8,12,7],
      [11,9,13],
      [13,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.06,3.519],[-5.243,-0.278]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.63,3.49,0.72],[4.76,6.51,0.58],[7.41,9.17,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.53,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-brouwersstraat-33-amsterdam",
  name: "Binnen Brouwersstraat 33 (Amsterdam)",
  description: "Binnen Brouwersstraat 33 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02557/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002940?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
