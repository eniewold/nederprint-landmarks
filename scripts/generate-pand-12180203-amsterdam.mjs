// Pand 12180203 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180203",
  origin: [121544.95,486935.69],
  groundHeight: 43.463,
  groundSamplePoints: [[-0.659,-2.526],[-1.367,-2.32],[-0.952,-3.534],[-1.66,-3.328]],
  groundNapM: 0.473,
  parts: [
  {
    vertices: [
      [-1.191,1.582,-0.55],
      [1.684,0.969,-0.55],
      [1.131,-1.651,-0.55],
      [-0.854,-1.222,-0.55],
      [-0.811,-1.018,-0.55],
      [-1.701,-0.828,-0.55],
      [1.684,0.969,15.481],
      [-1.191,1.582,15.568],
      [-1.701,-0.828,12.019],
      [-0.811,-1.018,11.992],
      [-0.854,-1.222,11.693],
      [1.131,-1.651,11.623],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [9,6,7],
      [7,8,9],
      [9,10,11],
      [6,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.684,0.969],[-1.191,1.582]],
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
  slug: "pand-12180203-amsterdam",
  name: "Pand 12180203 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
