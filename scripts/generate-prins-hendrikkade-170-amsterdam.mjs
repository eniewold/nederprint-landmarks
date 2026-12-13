// Prins Hendrikkade 170 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181608",
  origin: [122469.45,487205.2],
  groundHeight: 45.379,
  groundSamplePoints: [[8.188,14.459],[7.238,15.002],[9.139,13.916],[7.668,13.547]],
  groundNapM: 2.389,
  parts: [
  {
    vertices: [
      [1.263,-2.131,-0.55],
      [-1.785,1.19,-0.55],
      [5.098,13.445,-0.55],
      [8.901,11.274,-0.55],
      [2.638,0.282,-0.55],
      [-0.644,-0.053,-0.55],
      [-1.028,2.539,-0.55],
      [8.901,11.274,15.331],
      [5.098,13.445,15.255],
      [-1.028,2.539,13.461],
      [-1.028,2.539,15.145],
      [0.432,1.64,15.909],
      [0.432,1.64,15.175],
      [-0.011,1.913,15.166],
      [2.638,0.282,15.219],
      [2.638,0.282,14.393],
      [-0.644,-0.053,14.804],
      [-0.644,-0.053,14.898],
      [-0.554,0.089,14.897],
      [0.432,1.64,14.881],
      [-1.785,1.19,12.729],
      [1.263,-2.131,14.392],
    ],
    faces: [
      [6,3,4],
      [4,0,5],
      [5,1,6],
      [3,6,2],
      [4,5,6],
      [2,8,3],
      [7,3,8],
      [9,2,6],
      [9,10,8],
      [2,9,8],
      [12,13,11],
      [10,9,13],
      [3,7,15],
      [15,4,3],
      [14,15,7],
      [16,17,18],
      [12,11,18],
      [18,19,12],
      [20,1,5],
      [5,16,20],
      [20,6,1],
      [6,20,9],
      [14,19,15],
      [19,14,12],
      [4,15,21],
      [21,0,4],
      [21,5,0],
      [16,21,17],
      [5,21,16],
      [18,20,16],
      [13,18,11],
      [20,13,9],
      [13,20,18],
      [8,10,13],
      [14,7,12],
      [13,12,8],
      [7,8,12],
      [19,18,15],
      [21,15,18],
      [17,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.9,11.289],[5.097,13.46]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.19,0.72],[5.27,7.78,0.58],[8.68,11.18,0.58],[12.08,14.59,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.23,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "prins-hendrikkade-170-amsterdam",
  name: "Prins Hendrikkade 170 (Amsterdam)",
  description: "Prins Hendrikkade 170 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_02124/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
