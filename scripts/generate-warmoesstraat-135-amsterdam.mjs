// Warmoesstraat 135 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179033",
  origin: [121559.87,487440.02],
  groundHeight: 45.101,
  groundSamplePoints: [[-7.692,4.329],[-9.092,2.87],[-6.293,5.788],[-8.45,5.056]],
  groundNapM: 2.111,
  parts: [
  {
    vertices: [
      [8.561,0.019,-0.55],
      [5.312,-6.586,-0.55],
      [-9.516,0.463,-0.55],
      [-7.016,-0.726,-0.55],
      [-3.918,6.297,-0.55],
      [-1.949,5.307,-0.55],
      [-2.909,3.596,13.791],
      [-2.909,3.596,10.715],
      [-7.016,-0.726,10.713],
      [-7.016,-0.726,13.843],
      [-9.516,0.463,10.826],
      [-1.949,5.307,13.778],
      [-1.949,5.307,10.736],
      [-2.917,5.131,10.761],
      [-2.917,5.131,13.79],
      [-3.918,6.297,10.827],
      [5.312,-6.586,13.689],
      [8.561,0.019,13.647],
    ],
    faces: [
      [4,3,2],
      [3,4,5],
      [5,0,1],
      [3,5,1],
      [6,7,8],
      [8,9,6],
      [8,2,3],
      [2,8,10],
      [13,14,11],
      [11,12,13],
      [4,15,12],
      [12,5,4],
      [10,4,2],
      [4,10,15],
      [0,17,1],
      [16,1,17],
      [12,11,17],
      [0,5,12],
      [12,17,0],
      [8,3,1],
      [8,16,9],
      [16,8,1],
      [6,13,7],
      [13,6,14],
      [17,11,6],
      [9,16,6],
      [14,6,11],
      [17,6,16],
      [10,8,7],
      [13,12,15],
      [10,7,15],
      [13,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.919,6.312],[-9.517,0.477]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.38,0.609],[4.57,6.85,0.609],[7.86,10.14,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 10.78,
    sill: false,
    ledge: 3.9,
  },
  {
    line: [[5.311,-6.571],[8.56,0.033]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.22,0.565],[4.41,6.59,0.565],[7.6,9.79,0.565],[10.8,12.98,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-135-amsterdam",
  name: "Warmoesstraat 135 (Amsterdam)",
  description: "Warmoesstraat 135 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/09/05/TMX7316010203-002793/pano_0000_000124/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
