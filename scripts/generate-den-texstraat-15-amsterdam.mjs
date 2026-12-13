// Den Texstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179383",
  origin: [121406.5,485793.63],
  groundHeight: 44.071,
  groundSamplePoints: [[-0.757,-7.767],[0.759,-7.917],[-2.274,-7.617],[-0.861,-8.812]],
  groundNapM: 1.081,
  parts: [
  {
    vertices: [
      [-3.657,-6.122,-0.55],
      [-2.347,6.902,-0.55],
      [0.241,6.643,-0.55],
      [0.209,6.331,-0.55],
      [3.687,5.982,-0.55],
      [2.409,-6.721,-0.55],
      [0.209,6.331,13.963],
      [0.241,6.643,13.959],
      [3.687,5.982,13.933],
      [-2.347,6.902,13.981],
      [-3.657,-6.122,14.147],
      [2.409,-6.721,14.095],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,1,0],
      [0,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.657,-6.124],[2.408,-6.724]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.86,0.639],[4.94,7.17,0.58],[8.07,10.3,0.58],[11.2,13.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.06,
    sill: true,
    ledge: 4.38,
  },
  {
    line: [[3.686,5.98],[-2.347,6.9]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.81,0.64],[4.89,7.09,0.58],[7.99,10.18,0.58],[11.08,13.27,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-15-amsterdam",
  name: "Den Texstraat 15 (Amsterdam)",
  description: "Den Texstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00888/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
