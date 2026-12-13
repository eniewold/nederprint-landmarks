// Pand 12172924 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172924",
  origin: [120811.59,487698.32],
  groundHeight: 43.634,
  groundSamplePoints: [[-1.272,-2.208],[-2.333,-1.595],[-0.212,-2.82],[-1.797,-3.117]],
  groundNapM: 0.644,
  parts: [
  {
    vertices: [
      [-2.718,0.193,-0.55],
      [-1.519,2.271,-0.55],
      [2.724,-0.179,-0.55],
      [1.525,-2.256,-0.55],
      [-1.519,2.271,2.33],
      [-2.718,0.193,2.324],
      [2.724,-0.179,2.35],
      [1.525,-2.256,2.344],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12172924-amsterdam", "Pand 12172924 (Amsterdam)", "Pand 12172924 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
