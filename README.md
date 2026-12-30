# KORVUS Duel Lab

[**Abrir o simulador**](https://amaralzinhocraft.github.io/KORVUS-Duel-Lab/) · [Primeira contribuição](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab/issues/1) · [Guia de contribuição](CONTRIBUTING.md)

**Um ponto de dano faz diferença?** No duelo de Faísca contra Basalto, passar de 25 para 26 não muda a quantidade de vitórias. Passar de 26 para 27 rende 759 vitórias a mais para Faísca.

| Dano de Faísca | Vitórias em 5.000 duelos | Taxa |
| --- | ---: | ---: |
| 25 | 2.874 | 57,48% |
| 26 | 2.874 | 57,48% |
| 27 | 3.633 | 72,66% |

Com 400 de vida, Basalto resiste a 15 golpes normais de 26. Com 27 de dano por golpe, o total chega a 405. Experimente os dois botões no início da página para reproduzir os resultados com a semente 42.

## Onde ajudar

- [Inverter os lados](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab/issues/1) — HTML, JavaScript e acessibilidade.
- [Gráfico de dano](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab/issues/2) — visualização de dados.
- [Salvar cenários em JSON](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab/issues/3) — validação e testes.

## Uso offline

Simulador de duelos para quem está ajustando personagens. Funciona offline, sem instalação. Inclui exportação de atributos em Luau para protótipos no Roblox.

## Experimente

1. Abra index.html no navegador e veja o resultado de 5.000 duelos entre Faísca e Basalto.
2. Clique em **Fixar para comparar**.
3. Altere o dano de Faísca de 25 para 27 e clique em **Simular duelos**. Compare a diferença em pontos percentuais.
4. Baixe os cenários em CSV ou abra os atributos em Luau para copiar os valores. O CSV usa ponto e vírgula como separador e ponto decimal.

## Modelo

Cada ataque pode ser esquivado e tem chance de crítico com dano dobrado. Ambos começam no instante zero. Os intervalos são em milissegundos. Golpes simultâneos são resolvidos juntos, inclusive no segundo 60. Nocaute duplo ou tempo esgotado sem vencedor gera empate.

O gerador xorshift32 usa uma semente inteira positiva de 32 bits. Repetir os parâmetros e a semente reproduz o resultado. Teste também outras sementes para conferir a variação.

Os personagens são fictícios. O modelo ignora posicionamento, habilidades e decisões humanas. O resultado serve para escolher ajustes a testar em partidas reais. O trecho Luau exporta apenas os atributos.

## Desenvolvimento

Execute `node test.cjs` com Node.js 20 ou superior. Sem dependências externas. O motor fica no bloco engine de index.html.

Licença MIT.
