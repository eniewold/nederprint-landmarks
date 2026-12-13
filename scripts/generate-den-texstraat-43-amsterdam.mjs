// Den Texstraat 43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179094",
  origin: [121492.86,485784.99],
  groundHeight: 44.295,
  groundSamplePoints: [[0.794,7.898],[2.286,7.748],[-0.697,8.047],[0.899,8.943]],
  groundNapM: 1.305,
  parts: [
  {
    vertices: [
      [-2.323,6.856,-0.55],
      [3.642,6.257,-0.55],
      [2.327,-6.822,-0.55],
      [-3.643,-6.273,-0.55],
      [3.477,4.609,-0.55],
      [-2.473,5.359,-0.55],
      [3.642,6.257,13.579],
      [-2.323,6.856,13.58],
      [3.477,4.609,14.206],
      [3.477,4.609,13.678],
      [1.217,4.256,13.712],
      [1.217,4.256,14.174],
      [2.327,-6.822,13.963],
      [-2.473,5.359,14.156],
      [-2.473,5.359,13.669],
      [-3.643,-6.273,13.909],
      [-0.451,4.531,14.161],
      [-0.451,4.531,13.706],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [10,11,8],
      [8,9,10],
      [9,8,12],
      [2,4,9],
      [9,12,2],
      [14,5,3],
      [14,15,13],
      [15,14,3],
      [15,3,2],
      [2,12,15],
      [1,6,4],
      [9,4,6],
      [7,0,5],
      [5,14,7],
      [14,13,17],
      [16,17,13],
      [17,16,10],
      [11,10,16],
      [12,8,11],
      [13,15,16],
      [12,11,15],
      [16,15,11],
      [7,14,17],
      [9,6,10],
      [17,10,6],
      [7,17,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.643,-6.275],[2.327,-6.825]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.81,0.632],[4.89,7.08,0.58],[7.98,10.16,0.58],[11.06,13.25,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.89,
    sill: true,
    ledge: 4.33,
  },
  {
    line: [[3.642,6.255],[-2.323,6.854]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.71,0.632],[4.79,6.9,0.58],[7.8,9.92,0.58],[10.82,12.93,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-43-amsterdam",
  name: "Den Texstraat 43 (Amsterdam)",
  description: "Den Texstraat 43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00871/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
