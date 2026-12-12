// Willeskopstraat 149–161 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102754",
  origin: [127701.47,478642.95],
  groundHeight: 41.899,
  groundSamplePoints: [[-1.501,-14.412],[-5.609,-14.412],[2.606,-14.412],[-1.501,-15.462]],
  groundNapM: -1.091,
  parts: [
  {
    vertices: [
      [6.714,-13.073,-0.55],
      [-9.716,-13.073,-0.55],
      [-9.718,-1.353,-0.55],
      [-4.364,-1.348,-0.55],
      [-4.368,15.454,-0.55],
      [7.322,15.454,-0.55],
      [7.323,-1.004,-0.55],
      [6.731,-1.01,-0.55],
      [-9.716,-13.073,11.255],
      [6.714,-13.073,11.266],
      [-4.368,15.454,11.243],
      [-4.364,-1.348,11.252],
      [7.323,-1.004,11.26],
      [7.322,15.454,11.251],
      [-9.718,-1.353,11.248],
      [6.731,-1.01,11.259],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [5,6,7],
      [1,3,0],
      [4,7,3],
      [7,0,3],
      [8,1,0],
      [0,9,8],
      [10,4,3],
      [3,11,10],
      [5,13,6],
      [12,6,13],
      [4,10,5],
      [13,5,10],
      [2,14,3],
      [11,3,14],
      [14,2,1],
      [1,8,14],
      [15,7,6],
      [6,12,15],
      [7,15,0],
      [9,0,15],
      [14,8,11],
      [13,10,15],
      [15,12,13],
      [9,11,8],
      [11,15,10],
      [11,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.716,-13.062],[6.714,-13.062]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.62,0.72],[3.81,5.39,0.65],[6.4,7.99,0.65],[9.0,10.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.22,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "willeskopstraat-149161-amsterdam",
  name: "Willeskopstraat 149–161",
  description: "De gevel aan de waterzijde is circa 16,43 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/20/TMX7316010203-000850/pano_0000_001472/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
