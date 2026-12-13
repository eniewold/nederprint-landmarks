// Pand 12177831 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012177831",
  origin: [121556.81,486933.11],
  groundHeight: 44.462,
  groundSamplePoints: [[-0.571,-2.65],[-1.316,-2.488],[0.174,-2.812],[-0.794,-3.676]],
  groundNapM: 1.472,
  parts: [
  {
    vertices: [
      [-1.216,1.638,-0.55],
      [1.767,1.002,-0.55],
      [1.202,-1.664,-0.55],
      [-1.608,-1.055,-0.55],
      [-1.58,-0.884,-0.55],
      [-1.744,-0.853,-0.55],
      [1.202,-1.664,10.719],
      [1.767,1.002,14.686],
      [-1.744,-0.853,10.941],
      [-1.58,-0.884,10.949],
      [-1.608,-1.055,10.697],
      [-1.216,1.638,14.646],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [1,7,6],
      [6,2,1],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [8,0,5],
      [0,8,11],
      [10,3,2],
      [2,6,10],
      [0,11,1],
      [7,1,11],
      [9,11,8],
      [9,10,6],
      [6,11,9],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.608,-1.055],[1.202,-1.664]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,1,0.8],[5.22,7.96,0.67,1,0],[8.98,11.31,0.67,1,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[1.767,1.002],[-1.216,1.638]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,1,0.8],[5.22,7.96,0.67,1,0],[8.98,11.31,0.67,1,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
];

// Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12177831-amsterdam",
  name: "Pand 12177831 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
