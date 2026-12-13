// Pand 12174059 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012174059",
  origin: [120489.7,487784.92],
  groundHeight: 43.981,
  groundSamplePoints: [[-2.229,-0.761],[-1.988,-1.47],[-2.471,-0.051],[-3.223,-1.099]],
  groundNapM: 0.991,
  parts: [
  {
    vertices: [
      [-1.431,1.084,-0.55],
      [0.462,1.728,-0.55],
      [1.065,-0.042,-0.55],
      [-0.804,-0.759,-0.55],
      [0.462,1.728,2.374],
      [-1.431,1.084,2.367],
      [1.065,-0.042,2.492],
      [-0.804,-0.759,2.49],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12174059-amsterdam", "Pand 12174059 (Amsterdam)", "Pand 12174059 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
