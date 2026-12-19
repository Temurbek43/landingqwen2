#!/usr/bin/env python3
"""
Lotus (nilufar) guli 3D modeli — 3D chop etish uchun STL/STEP generatori.
Yon bag'ir + bir necha qatlam barglar (tashqari qavirilgan, ichkarigi ochilgan).
Ishlatish:  python lotus_model.py
Chiqish:   lotus.stl, lotus.step
"""

import numpy as np
import trimesh
from trimesh.creation import extrude_polygon
from shapely.geometry import Polygon

# ------------------------------------------------------------------
# Parametrlar (mm)
# ------------------------------------------------------------------
SCALE          = 100.0     # gulning umumiy diametri (mm)
T_THICK        = 2.4       # barg qalinligi (mm) - mustahkamlik uchun
BASE_R         = 0.16      # bag'r markazining radius nisbati
BASE_H         = 0.10      # bag'r balandligi nisbati
LAYERS = [
    # (son, uzunlik_nisbat, kenglik_nisbat, ochilish_burchak_deg, egilish, qavat_z_nisbat)
    (8,  0.50, 0.20, 78, 0.55, 0.02),   # tashqi qavat - deyarli yopiq
    (8,  0.42, 0.19, 62, 0.50, 0.05),   # 2-qavat (yarim burchakka siljitilgan)
    (8,  0.33, 0.17, 45, 0.45, 0.08),   # 3-qavat
    (7,  0.24, 0.15, 28, 0.35, 0.11),   # ichki qavat - ochiqroq
]
STALK_ON   = False         # True bo'lsa pastiga shtanga qo'shiladi
STALK_R    = 6.0           # shtanga radiusi mm
STALK_H    = 25.0          # shtanga balandligi mm


def petal_outline(L, W, n=40):
    """Barg konturi: parametrik egri (yarim chiganoq ko'rinishi)."""
    t = np.linspace(0, 1, n)
    x = L * t                                   # bo'ylab
    y = W * np.sin(np.pi * t**0.85)**1.2        # eni - uchiga yaqin torayadi
    pts_right = np.column_stack([x, y])
    pts_left = np.column_stack([x, -y])[::-1]
    return np.vstack([pts_right, pts_left])


def make_petal(L, W, tilt_deg, curl, thick, z0):
    """
    Bir barg: tekis poligon -> qalinlikda ekstruziya -> egish (curl) ->
    markazdan radial chiqarish va tilt bilan joylashtirish.
    """
    poly = Polygon(petal_outline(L, W))
    mesh = extrude_polygon(poly, height=thick)
    v = np.asarray(mesh.vertices, dtype=float)

    # --- Barg o'rtasidan pastga egish (qoshiqsimon/qavirilgan ko'rinish)
    xn = v[:, 0] / L                          # 0..1 bo'ylab
    bend = -curl * (L / 100.0) * (xn**2) * 40.0
    # qirralarni yuqoriga ko'tarish (barg chekkasi bukiladi)
    yn = np.abs(v[:, 1]) / max(W, 1e-9)
    edge_up = curl * yn**2 * (L / 100.0) * 18.0
    v[:, 2] += bend + edge_up

    # --- Tilt: barg o'qini X deb olsak, gorizontal tekislikka nisbatan ko'tarish
    a = np.radians(tilt_deg)
    ca, sa = np.cos(a), np.sin(a)
    y_old, z_old = v[:, 1].copy(), v[:, 2].copy()
    v[:, 1] = y_old
    v[:, 2] = z_old * ca
    # qalinlik yo'nalishini ham qiya qilamiz (soddalashtirilgan: z masshtab)

    # --- Markazdan chiqarish: barg tagiga yarim bag'r radiusi qadar suriladi
    base_off = BASE_R * SCALE
    v[:, 0] += base_off

    # --- Z ko'tarilish (qavat balandligi)
    v[:, 2] += z0 * SCALE

    m = trimesh.Trimesh(vertices=v, faces=mesh.faces, process=True)
    return m


def build_lotus():
    parts = []
    for li, (count, lr, wr, tilt, curl, zz) in enumerate(LAYERS):
        L = lr * SCALE
        W = wr * SCALE
        rot_off = (np.pi / count) if li % 2 else 0.0   # qavatlarni siljitish
        for i in range(count):
            ang = 2 * np.pi * i / count + rot_off
            p = make_petal(L, W, tilt, curl, T_THICK, zz)
            p.apply_transform(trimesh.transformations.rotation_matrix(
                ang, [0, 0, 1]))
            parts.append(p)

    # --- Yon bag'r: sferoid (yuqorisi biroz cho'ziq) + urug' uyasi izlari
    r = BASE_R * SCALE
    dome = trimesh.creation.icosphere(subdivisions=3, radius=r)
    d = np.asarray(dome.vertices, float)
    d[:, 2] = np.where(d[:, 2] > 0, d[:, 2] * 1.5, d[:, 2] * 0.9)
    d[:, 2] += BASE_H * SCALE * 0.4
    dome = trimesh.Trimesh(vertices=d, faces=dome.faces)
    parts.append(dome)

    # Urug' uyasidagi chuqurchalar (seman pods) — dekorativ kichik sharlar
    pod_r = r * 0.22
    for i in range(7):
        a = 2 * np.pi * i / 7
        rr = r * 0.55
        s = trimesh.creation.icosphere(subdivisions=2, radius=pod_r)
        sv = np.asarray(s.vertices, float)
        sv[:, 0] += rr * np.cos(a)
        sv[:, 1] += rr * np.sin(a)
        sv[:, 2] += BASE_H * SCALE * 1.1
        parts.append(trimesh.Trimesh(vertices=sv, faces=s.faces))

    # --- Kerak bo'lsa shtanga
    if STALK_ON:
        cyl = trimesh.creation.cylinder(radius=STALK_R, height=STALK_H,
                                        sections=48)
        cv = np.asarray(cyl.vertices, float)
        cv[:, 2] -= STALK_H + 2  # pastga
        cyl = trimesh.Trimesh(vertices=cv, faces=cyl.faces)
        parts.append(cyl)

    scene = trimesh.util.concatenate(parts)
    # Union bilan yagona watertight jismga yig'ish (manifold3d engine)
    try:
        import manifold3d
        b = scene.bounds
        center = (b[0] + b[1]) / 2.0
        batch_in = []
        for p in parts:
            m3 = manifold3d.Mesh(
                np.asarray(p.vertices - center, dtype=np.float32).reshape(-1, 3),
                np.asarray(p.faces, dtype=np.uint32).reshape(-1, 3))
            batch_in.append(manifold3d.Manifold(m3))
        result = manifold3d.Manifold.batch_boolean(
            batch_in, manifold3d.OpType.Add)
        out = result.to_mesh64()
        mm = trimesh.Trimesh(vertices=np.asarray(out.vert_properties)[:, :3] + center,
                             faces=np.asarray(out.tri_verts))
        mm.process(validate=True)
        if mm.is_watertight and mm.volume > 0:
            print(f"Union OK -> {len(mm.faces)} face, hajm: {mm.volume/1000:.1f} cm3")
            scene = mm
        else:
            print("Union natijasi watertight emas, concat holda qoldirildi")
    except Exception as e:
        print("Union ishlamadi, oddiy concat:", e)

    # Chop etish uchun eng past nuqtani Z=0 ga qo'yish
    mn = scene.bounds[0][2]
    scene.apply_translation([0, 0, -mn])
    scene.merge_vertices()
    scene.fix_normals()
    return scene


if __name__ == "__main__":
    lotus = build_lotus()
    ext = lotus.extents
    print(f"O'lcham: {ext[0]:.1f} x {ext[1]:.1f} x {ext[2]:.1f} mm")
    print(f"Watertight: {lotus.is_watertight}, face_count: {len(lotus.faces)}")

    lotus.export("/workspace/lotus.stl")
    try:
        lotus.export("/workspace/lotus.step")
        print("Export: lotus.stl + lotus.step")
    except Exception as e:
        print("STEP export ishlamadi:", e)
        print("Export: lotus.stl")
