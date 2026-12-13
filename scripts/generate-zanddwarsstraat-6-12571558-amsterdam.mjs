// Zanddwarsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571558",
  origin: [121788.95,487072.68],
  groundHeight: 43.999,
  groundSamplePoints: [[-1.961,-3.284],[-3.329,-2.718],[-0.593,-3.85],[2.096,-4.301]],
  groundNapM: 1.009,
  parts: [
  {
    vertices: [
      [4.57,0.586,-0.55],
      [2.52,-2.681,-0.55],
      [2.242,-2.566,-0.55],
      [1.292,-3.167,-0.55],
      [-4.18,-0.904,-0.55],
      [-2.374,3.461,-0.55],
      [1.979,-2.732,-0.55],
      [-3.744,0.149,-0.55],
      [3.64,-0.896,-0.55],
      [-3.041,1.847,-0.55],
      [-2.374,3.461,11.799],
      [-3.041,1.847,14.358],
      [2.242,-2.566,11.437],
      [2.52,-2.681,11.436],
      [4.57,0.586,11.82],
      [3.64,-0.896,14.346],
      [-3.744,0.149,1.238],
      [-4.18,-0.904,1.168],
      [1.292,-3.167,1.149],
      [-3.744,0.149,11.781],
      [1.979,-2.732,11.082],
      [1.979,-2.732,1.189],
    ],
    faces: [
      [8,1,2],
      [7,3,4],
      [8,5,0],
      [9,2,6],
      [9,3,7],
      [5,8,9],
      [3,9,6],
      [2,9,8],
      [10,5,9],
      [9,11,10],
      [13,2,1],
      [2,13,12],
      [5,10,0],
      [14,0,10],
      [0,14,8],
      [15,8,14],
      [8,15,13],
      [13,1,8],
      [17,7,4],
      [7,17,16],
      [18,4,3],
      [4,18,17],
      [16,9,7],
      [9,19,11],
      [19,9,16],
      [21,6,2],
      [21,12,20],
      [12,21,2],
      [18,3,6],
      [6,21,18],
      [20,16,21],
      [16,20,19],
      [10,11,15],
      [15,14,10],
      [17,18,16],
      [21,16,18],
      [11,20,12],
      [12,13,15],
      [20,11,19],
      [11,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.519,-2.681],[4.57,0.585]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.36,0.72],[4.44,6.3,0.58],[7.2,9.07,0.58],[9.97,11.83,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.47,
    sill: true,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "zanddwarsstraat-6-12571558-amsterdam",
  name: "Zanddwarsstraat 6 (Amsterdam)",
  description: "Zanddwarsstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/08/TMX7316010203-002031/pano_0000_001324/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
