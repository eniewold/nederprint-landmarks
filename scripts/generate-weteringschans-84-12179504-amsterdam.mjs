// Weteringschans 84 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179504",
  origin: [121430.15,485823.65],
  groundHeight: 44.303,
  groundSamplePoints: [[0.818,8.149],[-0.677,8.3],[2.314,7.997],[0.924,9.193]],
  groundNapM: 1.313,
  parts: [
  {
    vertices: [
      [2.307,-7.102,-0.55],
      [-3.676,-6.499,-0.55],
      [-2.308,7.11,-0.55],
      [3.675,6.506,-0.55],
      [2.426,-5.916,-0.55],
      [-3.581,-5.551,-0.55],
      [3.675,6.506,19.403],
      [-2.308,7.11,19.425],
      [2.426,-5.916,19.442],
      [2.426,-5.916,16.625],
      [-3.581,-5.551,16.507],
      [-3.676,-6.499,16.297],
      [-3.581,-5.551,19.466],
      [2.307,-7.102,16.362],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [10,12,7],
      [2,10,7],
      [11,1,0],
      [0,13,11],
      [12,10,9],
      [9,8,12],
      [4,9,13],
      [13,0,4],
      [6,7,8],
      [12,8,7],
      [10,11,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.674,6.503],[-2.309,7.108]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.54,0.634],[4.62,6.72,0.58],[7.62,9.72,0.58],[10.62,12.73,0.58],[13.63,15.73,0.58],[16.63,18.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 19.37,
    sill: true,
    ledge: 4.06,
  },
  {
    line: [[-3.677,-6.502],[2.306,-7.104]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.59,0.634],[4.67,6.76,0.58],[7.66,9.76,0.58],[10.66,12.75,0.58],[13.65,15.75,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-84-12179504-amsterdam",
  name: "Weteringschans 84 (Amsterdam)",
  description: "Weteringschans 84 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00635/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
