// Plantage Badlaan 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181658",
  origin: [122961.33,486335.47],
  groundHeight: 43.546,
  groundSamplePoints: [[-6.224,3.61],[-5.528,4.826],[-6.92,2.395],[-7.135,4.132]],
  groundNapM: 0.556,
  parts: [
  {
    vertices: [
      [-3.816,4.993,-0.55],
      [-3.863,5.019,-0.55],
      [-3.663,5.369,-0.55],
      [6.436,-0.506,-0.55],
      [3.62,-5.35,-0.55],
      [-6.448,0.507,-0.55],
      [4.91,0.382,-0.55],
      [2.162,-4.502,-0.55],
      [6.436,-0.506,9.702],
      [4.91,0.382,14.755],
      [-3.863,5.019,14.836],
      [-3.816,4.993,14.836],
      [-3.663,5.369,14.831],
      [-6.448,0.507,14.898],
      [3.62,-5.35,9.996],
      [2.162,-4.502,14.821],
    ],
    faces: [
      [0,1,2],
      [7,6,3],
      [3,4,7],
      [7,5,0],
      [6,0,2],
      [6,7,0],
      [6,9,8],
      [8,3,6],
      [10,1,0],
      [0,11,10],
      [12,2,1],
      [1,10,12],
      [11,0,5],
      [5,13,11],
      [3,8,4],
      [14,4,8],
      [14,7,4],
      [7,14,15],
      [15,5,7],
      [5,15,13],
      [2,12,9],
      [9,6,2],
      [8,9,15],
      [15,14,8],
      [13,15,11],
      [12,10,11],
      [9,11,15],
      [9,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.66,5.37],[-6.445,0.508]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.09,0.602],[5.17,7.57,0.58],[8.47,10.86,0.58],[11.76,14.16,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.8,
    sill: true,
    ledge: 4.61,
  },
  {
    line: [[3.622,-5.349],[6.439,-0.505]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.1,0.602],[5.18,7.43,0.58],[8.33,10.59,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-badlaan-14-amsterdam",
  name: "Plantage Badlaan 14 (Amsterdam)",
  description: "Plantage Badlaan 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01392/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004397?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
