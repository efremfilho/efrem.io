#!/usr/bin/env python3
"""Reduz as capturas dos experimentos (PNG com no máximo 128 cores, sem pontilhado).

    python3 _tools/guia/otimizar-capturas.py [pasta]

A pasta padrão é assets/img/guia/experimentos. Precisa do Pillow (pip install pillow).
O capturar-experimentos.js chama este script sozinho no fim.
"""
import os
import sys

from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
PASTA = sys.argv[1] if len(sys.argv) > 1 else os.path.join(AQUI, '..', '..', 'assets', 'img', 'guia', 'experimentos')

antes = depois = 0
for raiz, _, arquivos in os.walk(PASTA):
    for nome in arquivos:
        if not nome.endswith('.png'):
            continue
        caminho = os.path.join(raiz, nome)
        antes += os.path.getsize(caminho)
        imagem = Image.open(caminho).convert('RGB')
        imagem.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(caminho, 'PNG', optimize=True)
        depois += os.path.getsize(caminho)
print('capturas otimizadas: %d KB -> %d KB' % (antes // 1024, depois // 1024))
