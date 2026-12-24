#!/usr/bin/env python3
"""Reduz as capturas dos experimentos (PNG com no máximo 128 cores, sem pontilhado).

    python3 _tools/guia/otimizar-capturas.py [pasta ou arquivos]

Sem argumento, usa a pasta assets/img/guia/experimentos. Precisa do Pillow (pip install pillow).
O capturar-experimentos.js chama este script sozinho no fim.
"""
import os
import sys

from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ALVOS = sys.argv[1:] or [os.path.join(AQUI, '..', '..', 'assets', 'img', 'guia', 'experimentos')]


def imagens(alvo):
    if os.path.isfile(alvo):
        return [alvo]
    return [os.path.join(raiz, nome) for raiz, _, nomes in os.walk(alvo) for nome in nomes if nome.endswith('.png')]


antes = depois = 0
for alvo in ALVOS:
    for caminho in imagens(alvo):
        antes += os.path.getsize(caminho)
        imagem = Image.open(caminho).convert('RGB')
        imagem.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(caminho, 'PNG', optimize=True)
        depois += os.path.getsize(caminho)
print('capturas otimizadas: %d KB -> %d KB' % (antes // 1024, depois // 1024))
