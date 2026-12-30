# KORVUS Duel Lab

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
