"""KEEPER ARCADE 앱 아이콘 생성 (외부 패키지 없음).

32x32 픽셀 아트(산타 모자 쓴 돔 카메라)를 정수배로 키워 PNG로 저장한다.
실행: python3 icons/make_icons.py
"""
import math
import os
import struct
import zlib

N = 32
CX = 16.0  # 좌우 대칭축 (픽셀 중심 기준)

PALETTE = {
    '.': (0x0b, 0x0f, 0x1f),  # 배경
    'K': (0x05, 0x07, 0x0f),  # 외곽선
    's': (0xc9, 0xd0, 0xe6),  # 눈
    'R': (0xff, 0x3b, 0x3b),  # 모자
    'r': (0xb3, 0x20, 0x2a),  # 모자 그림자
    'W': (0xf4, 0xf6, 0xfb),  # 털 장식
    'w': (0xb9, 0xc2, 0xe0),  # 털 장식 그림자
    'G': (0xd9, 0xde, 0xec),  # 카메라 몸체
    'g': (0x8d, 0x97, 0xbd),  # 몸체 그림자
    'D': (0x2c, 0x3a, 0x80),  # 돔 유리
    'd': (0x16, 0x1d, 0x42),  # 돔 그림자
    'h': (0x4f, 0xb4, 0xff),  # 돔 반사광
    'o': (0x5a, 0x66, 0xa8),  # 렌즈 테
    'L': (0x05, 0x07, 0x0f),  # 렌즈
    'E': (0xff, 0x3b, 0x3b),  # 녹화 LED
}


def dist(x, y, cx, cy):
    return math.hypot(x + 0.5 - cx, y + 0.5 - cy)


def draw():
    g = [['.'] * N for _ in range(N)]

    # 돔 (반구, 아래쪽 절반)
    for y in range(20, N):
        for x in range(N):
            d = dist(x, y, CX, 20)
            if d <= 9.5:
                shade = (x + 0.5 - CX) + (y + 0.5 - 20) * 0.7
                g[y][x] = 'd' if shade > 5.5 else 'D'
            if 6.4 <= d <= 7.4 and x < 12 and y <= 25:
                g[y][x] = 'h'
    # 렌즈
    for y in range(20, N):
        for x in range(N):
            d = dist(x, y, CX, 23.5)
            if d <= 2.2:
                g[y][x] = 'L'
            elif d <= 3.2:
                g[y][x] = 'o'
    g[22][15] = 'W'  # 렌즈 반짝임
    g[21][21] = 'E'  # 녹화 LED

    # 천장 마운트 (17행은 모자 테와 구분하는 선)
    for y in range(17, 20):
        for x in range(5, 27):
            g[y][x] = {17: 'K', 18: 'G', 19: 'g'}[y]

    # 모자 몸통 (오른쪽으로 기운 원뿔)
    for y in range(5, 14):
        left = 8 + (13 - y) * 1.9
        right = 23 if y >= 9 else 24 + (1 if y <= 5 else 0)
        for x in range(N):
            if left <= x + 0.5 <= right + 1:
                g[y][x] = 'r' if x >= right - 1 else 'R'

    # 털 장식 (모자 테)
    for y in range(14, 17):
        for x in range(6, 26):
            if y in (14, 16) and x in (6, 25):
                continue  # 모서리 둥글게
            g[y][x] = 'w' if y == 16 else 'W'

    # 방울
    for y in range(N):
        for x in range(N):
            d = dist(x, y, 26.5, 4.5)
            if d <= 2.5:
                g[y][x] = 'w' if (x + 0.5 - 26.5) + (y + 0.5 - 4.5) > 1.5 else 'W'

    # 외곽선: 배경 중 도형과 상하좌우로 맞닿은 칸
    shape = {(x, y) for y in range(N) for x in range(N) if g[y][x] != '.'}
    for y in range(N):
        for x in range(N):
            if g[y][x] == '.' and any((x + dx, y + dy) in shape
                                       for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                g[y][x] = 'K'
    # 세로 가운데 맞춤: 한 줄 아래로
    g = [['.'] * N] + g[:-1]
    # 눈 (외곽선 계산 후에 찍어 테두리가 생기지 않게)
    for x, y in ((3, 3), (7, 9), (2, 15), (29, 12), (28, 21), (4, 27), (12, 2), (30, 29)):
        if g[y][x] == '.':
            g[y][x] = 's'
    return g


def write_png(path, grid, scale):
    size = N * scale
    rows = []
    for row in grid:
        line = b''.join(bytes(PALETTE[c]) * scale for c in row)
        rows.extend([b'\x00' + line] * scale)
    raw = b''.join(rows)

    def chunk(tag, data):
        return (struct.pack('>I', len(data)) + tag + data
                + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff))

    png = (b'\x89PNG\r\n\x1a\n'
           + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
           + chunk(b'IDAT', zlib.compress(raw, 9))
           + chunk(b'IEND', b''))
    with open(path, 'wb') as f:
        f.write(png)


if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    grid = draw()
    print('\n'.join(''.join(r) for r in grid))
    write_png(os.path.join(here, 'icon-192.png'), grid, 6)
    write_png(os.path.join(here, 'icon-512.png'), grid, 16)
