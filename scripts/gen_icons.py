#!/usr/bin/env python3
"""生成 App 图标：橙色圆角方块 + 白色笑脸。纯标准库，无依赖。"""
import zlib, struct, os

W = H = 512

def make_png(pixels, w, h):
    # pixels: list of rows, each row bytes RGBA
    raw = b''.join(b'\x00' + row for row in pixels)
    def chunk(tag, data):
        c = tag + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr)
            + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))

def in_rrect(x, y, w, h, r):
    if x < 0 or x >= w or y < 0 or y >= h:
        return False
    if x < r and y < r:
        return (x - r) ** 2 + (y - r) ** 2 <= r * r
    if x >= w - r and y < r:
        return (x - (w - 1 - r)) ** 2 + (y - r) ** 2 <= r * r
    if x < r and y >= h - r:
        return (x - r) ** 2 + (y - (h - 1 - r)) ** 2 <= r * r
    if x >= w - r and y >= h - r:
        return (x - (w - 1 - r)) ** 2 + (y - (h - 1 - r)) ** 2 <= r * r
    return True

def in_circle(x, y, cx, cy, r):
    return (x - cx) ** 2 + (y - cy) ** 2 <= r * r

BG = (255, 138, 61)      # 橙色
FACE = (255, 255, 255)   # 白脸
FEAT = (60, 50, 55)      # 眼睛/嘴
CHEEK = (255, 179, 193)  # 腮红

rows = []
for y in range(H):
    row = bytearray()
    for x in range(W):
        r = g = b = a = 0
        if in_rrect(x, y, W, H, 110):
            r, g, b, a = BG[0], BG[1], BG[2], 255
            # 脸（白色圆）
            if in_circle(x, y, 256, 250, 178):
                r, g, b = FACE
                # 腮红
                if in_circle(x, y, 168, 292, 30) or in_circle(x, y, 344, 292, 30):
                    r, g, b = CHEEK
                # 眼睛
                if in_circle(x, y, 196, 208, 26) or in_circle(x, y, 316, 208, 26):
                    r, g, b = FEAT
                # 嘴（下半个圆环）
                d = ((x - 256) ** 2 + (y - 300) ** 2) ** 0.5
                if 82 <= d <= 108 and y > 300:
                    r, g, b = FEAT
        row += bytes((r, g, b, a))
    rows.append(bytes(row))

png = make_png(rows, W, H)
os.makedirs('icons', exist_ok=True)
open('icons/icon-512.png', 'wb').write(png)

def downsample(rows, tw, th):
    out = []
    for ty in range(th):
        row = bytearray()
        sy = min(int((ty + 0.5) * H / th), H - 1)
        for tx in range(tw):
            sx = min(int((tx + 0.5) * W / tw), W - 1)
            off = sx * 4
            row += rows[sy][off:off + 4]
        out.append(bytes(row))
    return out

open('icons/icon-192.png', 'wb').write(make_png(downsample(rows, 192, 192), 192, 192))
open('icons/apple-touch-icon.png', 'wb').write(make_png(downsample(rows, 180, 180), 180, 180))
print('done: icon-512.png, icon-192.png, apple-touch-icon.png')
