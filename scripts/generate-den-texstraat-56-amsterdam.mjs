// Den Texstraat 56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171190",
  origin: [121526.65,485754.5],
  groundHeight: 44.085,
  groundSamplePoints: [[0.683,6.813],[2.119,6.667],[-0.752,6.958],[0.789,7.857]],
  groundNapM: 1.095,
  parts: [
  {
    vertices: [
      [2.316,-5.748,-0.55],
      [-3.426,-5.169,-0.55],
      [-2.323,5.762,-0.55],
      [3.42,5.181,-0.55],
      [-2.924,-0.186,-0.55],
      [-2.76,1.438,-0.55],
      [-2.323,5.762,13.756],
      [-2.76,1.438,13.658],
      [-1.894,1.597,15.809],
      [-1.894,1.597,13.654],
      [-2.76,1.438,16.228],
      [-2.924,-0.186,13.621],
      [-3.426,-5.169,13.508],
      [2.316,-5.748,13.445],
      [3.42,5.181,13.693],
      [-2.924,-0.186,16.368],
      [-2.038,0.022,13.618],
      [-2.038,0.022,15.937],
    ],
    faces: [
      [3,5,2],
      [4,3,0],
      [0,1,4],
      [3,4,5],
      [7,2,5],
      [2,7,6],
      [7,10,8],
      [8,9,7],
      [12,4,1],
      [4,12,11],
      [3,14,13],
      [13,0,3],
      [2,6,14],
      [14,3,2],
      [13,1,0],
      [1,13,12],
      [11,5,4],
      [11,15,10],
      [5,11,7],
      [7,11,10],
      [17,11,16],
      [11,17,15],
      [9,8,16],
      [17,16,8],
      [10,15,17],
      [17,8,10],
      [6,7,9],
      [13,14,16],
      [11,12,16],
      [6,9,14],
      [13,16,12],
      [9,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.419,5.179],[-2.324,5.76]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.74,0.616],[4.82,6.95,0.58],[7.85,9.98,0.58],[10.88,13.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.66,
    sill: true,
    ledge: 4.26,
  },
  {
    line: [[-3.427,-5.171],[2.316,-5.75]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.66,0.616],[4.74,6.83,0.58],[7.73,9.81,0.58],[10.71,12.79,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-56-amsterdam",
  name: "Den Texstraat 56 (Amsterdam)",
  description: "Den Texstraat 56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00865/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
