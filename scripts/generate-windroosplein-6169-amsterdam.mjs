// Windroosplein 61–69 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180755",
  origin: [123470.75,487382.03],
  groundHeight: 44.381,
  groundSamplePoints: [[-3.018,5.824],[0.624,9.446],[-6.66,2.202],[-8.589,0.262]],
  groundNapM: 1.391,
  parts: [
  {
    vertices: [
      [-9.349,-2.367,-0.55],
      [5.219,12.121,-0.55],
      [12.342,4.947,-0.55],
      [-4.65,-11.95,-0.55],
      [-13.048,-3.487,-0.55],
      [-10.604,-1.104,-0.55],
      [-4.65,-11.95,13.517],
      [12.342,4.947,13.519],
      [5.219,12.121,13.512],
      [-9.349,-2.367,13.511],
      [-10.604,-1.104,13.51],
      [-13.048,-3.487,13.509],
    ],
    faces: [
      [0,1,2],
      [0,4,5],
      [0,2,3],
      [4,0,3],
      [6,3,2],
      [2,7,6],
      [0,9,1],
      [8,1,9],
      [1,8,2],
      [7,2,8],
      [5,10,0],
      [9,0,10],
      [4,11,5],
      [10,5,11],
      [11,4,3],
      [3,6,11],
      [9,10,11],
      [7,8,9],
      [9,11,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.65,-11.961],[12.341,4.936]],
    margin: 0.44,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,3.19,0.674],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.48,
    sill: false,
    ledge: 3.71,
  },
  {
    line: [[5.218,12.111],[-9.35,-2.377]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.19,0.665],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.83,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "windroosplein-6169-amsterdam",
  name: "Windroosplein 61–69 (Amsterdam)",
  description: "Windroosplein 61–69 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01019/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001547?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
