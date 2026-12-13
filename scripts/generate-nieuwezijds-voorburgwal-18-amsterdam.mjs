// Nieuwezijds Voorburgwal 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171062",
  origin: [121459.1,487817.8],
  groundHeight: 43.567,
  groundSamplePoints: [[-9.202,8.106],[-7.994,9.097],[-10.409,7.115],[-9.868,8.918]],
  groundNapM: 0.577,
  parts: [
  {
    vertices: [
      [9.145,-6.998,-0.55],
      [6.766,-9.057,-0.55],
      [-10.759,5.066,-0.55],
      [-8.156,7.203,-0.55],
      [-8.07,7.132,-0.55],
      [-7.031,8.126,-0.55],
      [-5.93,9.03,-0.55],
      [10.699,-5.684,-0.55],
      [9.287,-7.114,-0.55],
      [10.699,-5.684,15.057],
      [-5.93,9.03,14.348],
      [9.287,-7.114,17.875],
      [-7.031,8.126,16.32],
      [-8.156,7.203,18.332],
      [-10.759,5.066,13.239],
      [-8.07,7.132,18.33],
      [6.766,-9.057,13.096],
      [9.145,-6.998,17.878],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,0,6],
      [0,7,8],
      [5,1,4],
      [1,6,0],
      [6,1,5],
      [6,10,7],
      [9,7,10],
      [7,9,8],
      [11,8,9],
      [5,12,10],
      [10,6,5],
      [2,14,3],
      [13,3,14],
      [3,13,15],
      [15,4,3],
      [16,2,1],
      [2,16,14],
      [4,15,12],
      [12,5,4],
      [11,0,8],
      [0,11,17],
      [16,1,0],
      [0,17,16],
      [14,15,13],
      [15,14,16],
      [15,16,17],
      [10,12,17],
      [11,9,17],
      [15,17,12],
      [10,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.099,-9.311],[10.699,-5.67]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.07,0.557],[5.15,7.53,0.557],[8.43,10.81,0.557],[11.71,14.09,0.557]],
    depth: 0.26,
    arch: 0.35,
    crown: 14.73,
    sill: false,
    ledge: null,
  },
  {
    line: [[-5.93,9.045],[-10.76,5.08]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.11,0.65],[5.19,7.61,0.58],[8.51,10.93,0.58],[11.83,14.26,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-18-amsterdam",
  name: "Nieuwezijds Voorburgwal 18 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00588/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
