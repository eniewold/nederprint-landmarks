// Weteringschans 122 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177766",
  origin: [121580.55,485808.76],
  groundHeight: 44.222,
  groundSamplePoints: [[0.797,8.102],[2.653,7.918],[-1.059,8.287],[0.901,9.147]],
  groundNapM: 1.232,
  parts: [
  {
    vertices: [
      [3.015,-7.14,-0.55],
      [-4.326,-6.407,-0.55],
      [-3.048,7.13,-0.55],
      [4.376,6.392,-0.55],
      [-3.545,1.865,-0.55],
      [-3.743,-0.233,-0.55],
      [-3.048,7.13,16.868],
      [-3.545,1.865,16.827],
      [-2.016,1.725,19.37],
      [-2.016,1.725,16.826],
      [-3.545,1.865,19.317],
      [4.376,6.392,16.862],
      [3.015,-7.14,16.755],
      [-3.743,-0.233,16.81],
      [-4.326,-6.407,16.762],
      [-3.743,-0.233,18.023],
      [-2.036,-0.054,16.812],
      [-2.036,-0.054,18.286],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [0,5,3],
      [7,2,4],
      [2,7,6],
      [7,10,9],
      [8,9,10],
      [2,6,11],
      [11,3,2],
      [3,11,12],
      [12,0,3],
      [14,5,1],
      [5,14,13],
      [13,4,5],
      [7,15,10],
      [4,13,7],
      [15,7,13],
      [12,1,0],
      [1,12,14],
      [15,13,16],
      [16,17,15],
      [9,8,17],
      [17,16,9],
      [10,15,17],
      [17,8,10],
      [6,7,9],
      [12,11,16],
      [13,14,16],
      [6,9,11],
      [12,16,14],
      [9,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.375,6.39],[-3.048,7.128]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.7,0.571],[4.78,6.95,0.571],[7.85,10.03,0.571],[10.93,13.1,0.571],[14.0,16.18,0.571]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.82,
    sill: true,
    ledge: 4.22,
  },
  {
    line: [[-4.327,-6.41],[3.014,-7.143]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.67,0.566],[4.75,6.91,0.566],[7.81,9.97,0.566],[10.87,13.02,0.566],[13.92,16.08,0.566]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-122-amsterdam",
  name: "Weteringschans 122 (Amsterdam)",
  description: "Weteringschans 122 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/29/TMX7316010203-001681/pano_0000_005333/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
