"""Render RoboBuddy concept images locally using signed distance fields."""
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
EDITIONS = {
    "personal": ((0.86, 0.84, 0.73), (0.08, 0.70, 0.63), (0.12, 0.27, 0.29)),
    "kids": ((0.97, 0.70, 0.20), (0.16, 0.82, 0.72), (0.23, 0.22, 0.40)),
    "work": ((0.32, 0.38, 0.44), (0.16, 0.72, 0.93), (0.12, 0.20, 0.29)),
    "edu": ((0.86, 0.91, 0.96), (0.22, 0.48, 0.96), (0.13, 0.26, 0.40)),
}

def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)

def box(p, center, size, radius):
    q = np.abs(p - center) - np.array(size) + radius
    return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(np.max(q, axis=-1), 0) - radius

def sphere(p, center, radius):
    return np.linalg.norm(p - center, axis=-1) - radius

def scene(p, edition):
    x, y, z = p.T
    d = y.copy()
    material = np.zeros(len(p), dtype=np.int32)
    def add(v, m):
        nonlocal d, material
        mask = v < d
        d = np.minimum(d, v)
        material = np.where(mask, m, material)
    add(box(p, (0,.17,0), (.67,.16,.49), .15), 2)
    add(box(p, (0,.31,0), (.54,.06,.39), .06), 1)
    add(box(p, (0,.83,0), (.42,.47,.34), .22), 1)
    add(box(p, (0,.85,-.315), (.25,.22,.035), .035), 2)
    add(box(p, (0,1.32,0), (.18,.13,.17), .08), 3)
    add(box(p, (0,1.72,0), (.68,.43,.46), .25), 1)
    add(box(p, (0,1.73,-.40), (.53,.30,.105), .19), 3)
    for side in (-1,1):
        add(box(p, (side*.23,1.76,-.502), (.095,.145,.025), .065), 4)
        add(sphere(p, (side*.67,1.69,0), .14), 2)
        add(sphere(p, (side*.48,1.04,0), .15), 3)
        add(box(p, (side*.63,.91,-.015), (.115,.23,.15), .105), 1)
        add(sphere(p, (side*.64,.72,-.04), .12), 2)
    # Small indicator on the chest.
    add(sphere(p, (0,.96,-.36), .064), 4)
    if edition in ("kids", "edu"):
        # Two stacked learning blocks beside the robot.
        add(box(p, (-1.10,.14,.15), (.26,.14,.25), .05), 2)
        add(box(p, (-1.08,.38,.15), (.22,.11,.22), .045), 1)
    if edition == "work":
        add(box(p, (1.06,.12,.24), (.27,.12,.25), .05), 2)
        add(box(p, (1.06,.43,.24), (.07,.27,.07), .05), 3)
    return d, material

def render(name, colors, width=900, height=562):
    yy, xx = np.mgrid[0:height, 0:width]
    uv = np.stack(((xx.ravel()+.5-width/2)/height, (height/2-yy.ravel()-.5)/height), axis=1)
    eye = np.array([3.0, 2.25, -5.0])
    target = np.array([0, .98, 0])
    forward = unit(target-eye)
    right = unit(np.cross(forward, [0,1,0]))
    up = np.cross(right, forward)
    rays = unit(forward[None,:]*1.65 + uv[:,0,None]*right + uv[:,1,None]*up)
    t = np.zeros(len(rays))
    hit = np.zeros(len(rays), dtype=bool)
    for _ in range(110):
        active = np.flatnonzero(~hit & (t < 18))
        if not len(active): break
        dist, _ = scene(eye + rays[active]*t[active,None], name)
        close = dist < .0015
        hit[active[close]] = True
        t[active[~close]] += np.maximum(dist[~close], .001)
    rgb = np.tile(np.array(colors[2]), (len(rays),1)) * .70
    ids = np.flatnonzero(hit)
    p = eye + rays[ids]*t[ids,None]
    _, mat = scene(p, name)
    eps = .002
    normal = unit(np.stack([scene(p+np.eye(3)[i]*eps,name)[0] -
                            scene(p-np.eye(3)[i]*eps,name)[0] for i in range(3)], axis=1))
    palette = np.array([colors[2], colors[0], colors[1], (.035,.065,.085), (.26,.92,1.)])
    base = palette[mat]
    light = unit(np.array([-3., 6., -4.]))
    fill = unit(np.array([4., 3., 2.]))
    diffuse = np.maximum(normal @ light, 0)
    rim = np.maximum(normal @ fill, 0)
    # Soft contact shadow sampled toward the key light.
    shade = np.ones(len(p))
    for step in (0.04, .10, .20, .38, .65, 1.0, 1.5, 2.2):
        sd, _ = scene(p + normal*.008 + light*step, name)
        shade = np.minimum(shade, np.clip(9*sd/step, .12, 1))
    view = -rays[ids]
    half = unit(view + light)
    spec = np.maximum(np.sum(normal*half,axis=1),0)**55
    lit = base * (.32 + .72*diffuse[:,None]*shade[:,None] + .28*rim[:,None])
    lit += .35*spec[:,None]*shade[:,None]
    lit[mat == 4] += .25
    rgb[ids] = lit
    rgb = np.clip(rgb, 0, 1)**(1/2.2)
    image = Image.fromarray((rgb.reshape(height,width,3)*255).astype("uint8"))
    image.save(OUT / ("robobuddy-" + name + "-render.webp"), quality=92)
    print("Rendered", name, flush=True)

if __name__ == "__main__":
    for name, colors in EDITIONS.items():
        render(name, colors)
