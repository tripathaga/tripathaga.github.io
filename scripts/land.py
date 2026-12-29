"""Makes the two files of the land from their sources. Run it only to change them.

  python3 -I scripts/land.py <folder of Copernicus tiles> <folder of OpenStreetMap answers> public/land

Heights: Copernicus DEM GLO-30, tiles N29-N31 E077-E079, from copernicus-dem-30m.s3.amazonaws.com.
Lines: OpenStreetMap, api.openstreetmap.org: relations 1236089, 1236345 and 1243393 in full, and the
areas around Haridwar and Gomukh. The two are kept in separate files because their licences differ:
nothing taken from OpenStreetMap goes into the file of heights.
Needs numpy, scipy and tifffile.
"""
import json, math, os, struct, sys, zlib
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates, minimum_filter

DEM, OSM, OUT = sys.argv[1:4]
LON0, LAT0 = 78.6, 30.45                       # where x and z are 0
KX = 111.32 * math.cos(math.radians(LAT0))     # km to a degree of longitude
KZ = 110.86                                    # km to a degree of latitude
CELLS = 32                                     # squares along one side of a piece of land
NEAR, FAR = 0.1, 0.4                           # km between heights, by the river and away from it
NEAR_REACH, FAR_REACH = 3.0, 26.0              # km from the river
NEAR_STEP, FAR_STEP = 3, 12                    # metres to which heights are rounded

to_xz = lambda lon, lat: ((lon - LON0) * KX, (LAT0 - lat) * KZ)

# --- lines, from OpenStreetMap
def read(name):
    d = json.load(open(os.path.join(OSM, name)))['elements']
    return {e['id']: to_xz(e['lon'], e['lat']) for e in d if e['type'] == 'node'}, {e['id']: e['nodes'] for e in d if e['type'] == 'way'}

def join(name, ways):
    nodes, lines = read(name)
    line = []
    for way in ways:
        for n in lines[way]:
            if not line or line[-1] != nodes[n]: line.append(nodes[n])
    return line

BHAGIRATHI = (27282683, 229531420, 297379872, 297429226, 323348496, 323348500, 962189608, 962189609, 82303835, 313510334, 27282446, 27286263)
upper = join('bhagirathi.json', BHAGIRATHI)
whole = np.array(upper + join('ganga.json', (27282950, 82295325, 27283151))[1:])
meets = len(upper) - 1
alak = np.array(join('alak.json', (27283554,)))
canals = [np.array(join('hardwar.json', w)) for w in ((102788236,), (102788218,), (1006239708,))]
ice = [np.array(join('snout.json', (w,))) for w in (233453553,)]

def lengths(p): return np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
km = lengths(whole)
end = np.searchsorted(km, 311.0)
whole, km = whole[:end], km[:end]
alak = alak[lengths(alak) > lengths(alak)[-1] - 9]

def simpler(p, off):
    """Douglas and Peucker's way of leaving out points that a straight line would show as well."""
    keep, todo = {0, len(p) - 1}, [(0, len(p) - 1)]
    while todo:
        a, b = todo.pop()
        if b - a < 2: continue
        d = p[b] - p[a]; n = math.hypot(*d)
        q = p[a + 1:b] - p[a]
        far = np.abs(q[:, 0] * d[1] - q[:, 1] * d[0]) / n if n > 1e-9 else np.hypot(q[:, 0], q[:, 1])
        k = int(far.argmax())
        if far[k] > off: keep.add(a + 1 + k); todo += [(a, a + 1 + k), (a + 1 + k, b)]
    return np.array(sorted(keep))

# --- heights, from Copernicus
import tifffile
big = np.zeros((3 * 3600, 3 * 3600), np.float32)
for la in (29, 30, 31):
    for lo in (77, 78, 79):
        f = os.path.join(DEM, f'Copernicus_DSM_COG_10_N{la}_00_E0{lo}_00_DEM.tif')
        if os.path.exists(f): big[(31 - la) * 3600:(32 - la) * 3600, (lo - 77) * 3600:(lo - 76) * 3600] = tifffile.imread(f)

def height(field, x, z):
    row = (32 - (LAT0 - np.asarray(z) / KZ)) * 3600
    col = (np.asarray(x) / KX + LON0 - 77) * 3600
    return map_coordinates(field, [np.ravel(row), np.ravel(col)], order=1, mode='nearest').reshape(np.shape(x))

lowest = minimum_filter(big, 5)
def fall(p):
    """The height of the water: the lowest ground close by, made to fall all the way down."""
    h = height(lowest, p[:, 0], p[:, 1])
    down, up = np.minimum.accumulate(h), np.maximum.accumulate(h[::-1])[::-1]
    h = (down + up) / 2
    return np.minimum.accumulate(h)

def packed(p, h, off=0.012):
    k = simpler(p, off)
    q = np.round(np.c_[p[k] * 200, h[k]]).astype(int)      # 5 m, 5 m, 1 m
    return np.vstack([q[:1], np.diff(q, axis=0)]).ravel().tolist()

# Points at least every 150 m where heights are taken, so that the fall is true between the bends.
def dense(p, gap=0.15):
    d = lengths(p); at = np.unique(np.r_[d, np.arange(0, d[-1], gap)])
    return np.c_[np.interp(at, d, p[:, 0]), np.interp(at, d, p[:, 1])]

main = dense(whole)
os.makedirs(os.path.join(OUT, 'river'), exist_ok=True)
place = lambda q: round(float(km[np.hypot(*(whole - np.array(q)).T).argmin()]), 2)
lines = {
    'about': 'River lines from OpenStreetMap contributors, ODbL 1.0. See licence.txt beside this file. Heights of the water from Copernicus DEM GLO-30.',
    'unit': 'Each line is x, z in 5 m and height in 1 m, each point as its difference from the one before. x is east and z south of 78.6 E, 30.45 N.',
    'main': packed(main, fall(main)),
    'alakananda': packed(dense(alak), fall(dense(alak))),
    'canals': [packed(dense(c), fall(dense(c)), 0.008) for c in canals],
    'ice': [packed(i, np.zeros(len(i)), 0.06) for i in ice],
    'km': {'devprayag': round(float(km[meets]), 2), 'haridwar': place(to_xz(78.1708619, 29.9566381)), 'rishikesh': place(to_xz(78.3311, 30.1309)), 'tehri': place(to_xz(78.4805, 30.3778)), 'gangotri': place(to_xz(78.9388, 30.9947))},
}
with open(os.path.join(OUT, 'river', 'river.json'), 'w') as f: json.dump(lines, f, separators=(',', ':'))
print('km', lines['km'], 'points', len(lines['main']) // 3)

# --- pieces of land
guide = dense(whole, 0.5)[:, :]
def pieces(space, reach, step, smooth):
    field = gaussian_filter(big, smooth) if smooth else big
    side = CELLS * space
    want = set()
    for x, z in guide:
        for i in range(math.floor((x - reach) / side), math.floor((x + reach) / side) + 1):
            for j in range(math.floor((z - reach) / side), math.floor((z + reach) / side) + 1):
                dx = max(i * side - x, 0, x - (i + 1) * side); dz = max(j * side - z, 0, z - (j + 1) * side)
                if math.hypot(dx, dz) < reach: want.add((i, j))
    out = []
    for i, j in sorted(want):
        a = np.arange(CELLS + 1) * space
        x, z = np.meshgrid(i * side + a, j * side + a)
        out.append((i, j, np.round(height(field, x, z) / step).astype(np.int32)))
    return out

def code(ps):
    """Each height as its difference from what its neighbours suggest. Small numbers pack well."""
    lows, highs = [], []
    for _, _, h in ps:
        q = np.zeros_like(h); q[0, 0] = h[0, 0]
        q[0, 1:] = np.diff(h[0]); q[1:, 0] = np.diff(h[:, 0])
        q[1:, 1:] = h[1:, 1:] - h[1:, :-1] - h[:-1, 1:] + h[:-1, :-1]
        u = np.where(q >= 0, 2 * q, -2 * q - 1).ravel()
        lows.append((u & 255).astype(np.uint8)); highs.append((u >> 8).astype(np.uint8))
    return np.concatenate(lows + highs).tobytes()

near, far = pieces(NEAR, NEAR_REACH, NEAR_STEP, 1.0), pieces(FAR, FAR_REACH, FAR_STEP, 4.0)
head = struct.pack('<7H', CELLS, round(NEAR * 1000), NEAR_STEP, len(near), round(FAR * 1000), FAR_STEP, len(far))
where = b''.join(struct.pack('<2h', i, j) for i, j, _ in near + far)
raw = head + where + code(near) + code(far)
z = zlib.compressobj(9, zlib.DEFLATED, -15); data = z.compress(raw) + z.flush()
with open(os.path.join(OUT, 'heights.bin'), 'wb') as f: f.write(data)
print(len(near), 'near', len(far), 'far', len(data), 'bytes; near alone', len(zlib.compress(code(near), 9)))
