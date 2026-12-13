// Stormsteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182382",
  origin: [121869.87,487505.5],
  groundHeight: 45.008,
  groundSamplePoints: [[-6.269,3.698],[-6.844,2.712],[-5.694,4.683],[-7.176,4.227]],
  groundNapM: 2.018,
  parts: [
  {
    vertices: [
      [4.148,-4.897,-0.55],
      [-6.253,1.05,-0.55],
      [-3.953,4.992,-0.55],
      [6.338,-1.336,-0.55],
      [-4.543,3.981,-0.55],
      [5.052,-3.429,-0.55],
      [-5.929,0.864,-0.55],
      [5.052,-3.429,15.791],
      [6.338,-1.336,12.501],
      [-4.543,3.981,13.553],
      [-4.543,3.981,12.66],
      [-3.918,3.154,14.1],
      [-6.253,1.05,12.614],
      [-5.929,0.864,12.719],
      [-5.929,0.864,13.179],
      [-3.953,4.992,11.984],
      [-5.549,1.165,13.452],
      [4.148,-4.897,13.0],
      [-3.595,1.609,15.682],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [4,6,1],
      [5,4,3],
      [6,4,5],
      [3,8,5],
      [7,5,8],
      [9,10,11],
      [12,1,6],
      [13,14,12],
      [12,6,13],
      [2,15,3],
      [8,3,15],
      [14,13,16],
      [12,4,1],
      [4,12,10],
      [5,7,17],
      [17,0,5],
      [15,2,4],
      [10,9,15],
      [15,4,10],
      [13,6,0],
      [0,17,13],
      [12,11,10],
      [16,12,14],
      [11,16,18],
      [11,12,16],
      [7,8,15],
      [11,18,7],
      [15,9,11],
      [11,7,15],
      [18,17,7],
      [17,18,16],
      [17,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.253,1.046],[4.149,-4.901]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.71,0.577],[4.79,6.9,0.577],[7.8,9.92,0.577],[10.82,12.93,0.577]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.57,
    sill: true,
    ledge: 4.23,
  },
  {
    line: [[-3.953,4.989],[-6.253,1.046]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.6,0.72],[4.68,6.72,0.58],[7.62,9.66,0.58],[10.56,12.6,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stormsteeg-3-amsterdam",
  name: "Stormsteeg 3 (Amsterdam)",
  description: "Stormsteeg 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/27/TMX7316010203-002356/pano_0003_000112/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
