// Damstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180212",
  origin: [121500.25,487230.39],
  groundHeight: 44.596,
  groundSamplePoints: [[3.453,6.575],[4.153,6.188],[2.753,6.963],[3.961,7.494]],
  groundNapM: 1.606,
  parts: [
  {
    vertices: [
      [1.396,6.158,-0.55],
      [4.195,4.607,-0.55],
      [-1.349,-6.095,-0.55],
      [-4.241,-4.726,-0.55],
      [-0.697,-4.837,-0.55],
      [-3.514,-3.321,-0.55],
      [3.597,3.452,-0.55],
      [3.834,4.808,-0.55],
      [3.834,4.808,9.911],
      [1.396,6.158,10.494],
      [4.195,4.607,11.624],
      [3.834,4.808,11.428],
      [3.287,3.748,9.888],
      [3.287,3.748,11.457],
      [3.597,3.452,9.8],
      [3.597,3.452,11.654],
      [-4.241,-4.726,6.51],
      [-1.349,-6.095,7.221],
      [-3.514,-3.321,5.957],
      [-3.514,-3.321,10.292],
      [-0.697,-4.837,6.725],
      [-0.697,-4.837,9.623],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [6,0,7],
      [7,1,6],
      [4,5,6],
      [0,6,5],
      [0,9,8],
      [8,7,0],
      [8,11,10],
      [1,7,8],
      [8,10,1],
      [11,8,12],
      [12,13,11],
      [13,12,14],
      [14,15,13],
      [1,10,14],
      [14,6,1],
      [15,14,10],
      [16,3,2],
      [2,17,16],
      [18,0,5],
      [18,19,9],
      [0,18,9],
      [18,5,3],
      [3,16,18],
      [19,18,20],
      [20,21,19],
      [4,20,2],
      [17,2,20],
      [6,14,20],
      [20,4,6],
      [21,20,14],
      [11,13,10],
      [15,10,13],
      [18,16,17],
      [17,20,18],
      [9,19,12],
      [12,8,9],
      [21,14,19],
      [12,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.199,4.619],[1.399,6.169]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.57,0.72],[4.65,6.53,0.58],[7.43,9.31,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.95,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-38-amsterdam",
  name: "Damstraat 38 (Amsterdam)",
  description: "Damstraat 38 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02256/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
