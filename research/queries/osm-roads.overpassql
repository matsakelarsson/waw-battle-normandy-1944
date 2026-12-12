[out:json][timeout:600];
// Roads (not motorways or their links), and railways in use, disused, abandoned or razed. bbox S,W,N,E.
(
  way["highway"~"^(trunk|primary|secondary|tertiary)$"](48.88,-1.96,49.84,0.40);
  way["railway"~"^(rail|disused|abandoned|razed|narrow_gauge)$"](48.88,-1.96,49.84,0.40);
  way["highway"="motorway"](48.88,-1.96,49.84,0.40);
  way["landuse"~"^(quarry|landfill|industrial|port)$"](48.88,-1.96,49.84,0.40);
);
out geom;
