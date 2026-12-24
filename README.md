# Jogos para aulas de informática

Jogos em português para ensinar informática a crianças de 8 a 15 anos. Funcionam sem internet e sem instalar nada.

| Jogo | O que ensina | Arquivo |
|---|---|---|
| Digitador | Digitação em teclado ABNT2, com lições dos níveis Iniciante, Médio e Avançado | [Digitador.html](jogos/digitador/Digitador.html) |

## Como usar

Para experimentar no navegador: https://xgabriela.github.io/jogos-informatica/

Para usar na sala, sem internet:

1. Abra a página do arquivo do jogo e clique no botão de download.
2. Copie o arquivo para cada computador. Um pen drive serve.
3. Abra com dois cliques e use sempre o mesmo navegador em cada máquina.

No Digitador, contas e pontos ficam guardados no navegador de cada computador. Em "Para quem dá aula", salve uma cópia no fim da aula e junte as cópias de vários computadores.

O [guia para quem dá aula](jogos/digitador/GUIA.md) explica o passo a passo.

As cópias têm os apelidos das crianças. Não envie esses arquivos para o repositório.

## Como mudar o Digitador

Os textos ficam em `jogos/digitador/src/textos.js`. Depois de editar, gere o arquivo do jogo:

```
python3 jogos/digitador/src/montar.py
```

## Como adicionar um jogo

Crie uma pasta em `jogos/` e acrescente uma linha na tabela acima e um item em `index.html`.

## Créditos

Fonte Baloo 2, sob a SIL Open Font License. O texto da licença está em `jogos/digitador/src/fonte-baloo2-LICENSE.txt`.
