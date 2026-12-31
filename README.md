# KORVUS DevTools · Duel Lab 0.7

Painel de balanceamento de jogos para testar decisões de combate, progressão e economia antes de mudar o código do jogo.

[**Abrir o simulador**](https://korvus-devtools-lab.convivialmarmalade32.chatgpt.site/) · [GitHub](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab) · [Guia de contribuição](CONTRIBUTING.md) · [English](#english)

## Arena Korvmon

Na aba **Arena**, os oito campeões usam atributos fictícios e editáveis. Cada rodada simula os 28 pares, com 500 lutas por par. Linhas e colunas opostas compartilham as mesmas lutas. Para reproduzir a sequência aleatória, **Abrir duelo** conserva a ordem original dos lutadores. O CSV inclui os atributos, os placares e a semente de cada par.

1. Com a semente 42 e os exemplos originais, selecione Voltrix contra Farolho. O placar fica em 249 a 251.
2. Clique em **Fixar referência**. Na classificação, selecione um campeão e ajuste o dano. Compare a mudança em pontos percentuais mantendo a mesma semente. Cada percentual mede os pontos conquistados sobre 3.500 possíveis, com meio ponto por empate.
3. A Copa sorteia a chave usando a semente da rodada. Cada série tem três lutas. Em caso de igualdade de vitórias, o sorteio reproduzível decide a vaga. Selecione uma série para rever sua primeira luta.

Os atributos ficam no navegador quando o armazenamento local está disponível. A referência vale apenas na sessão atual. O botão **Restaurar exemplos** substitui as edições após confirmação.

## Primeiro experimento

Abra `index.html` diretamente no navegador. No projeto hospedado, o arquivo fica em `dist/`. Não precisa de conta no modo offline.

1. Faísca começa com 25 de dano. Procure a barra 27 em **Impacto do dano** e selecione-a.
2. Confira o resultado completo. O gráfico usa até 1.200 duelos por coluna. Clicar fixa a referência anterior e executa o teste com o número de simulações escolhido.
3. Use **Testar 5 sementes** para medir a variação. Cada linha usa a quantidade de duelos selecionada. A faixa exibida é o intervalo observado nessas amostras, sem garantia estatística.
4. Salve a configuração, baixe o CSV ou copie os atributos em Luau para um ModuleScript no Roblox Studio.

| Dano de Faísca | Golpes sem crítico nem esquiva | Tempo para 400 de vida | Vitórias em 5.000 duelos com semente 42 |
|---:|---:|---:|---:|
|25|16|9,0 s|2.874 · 57,48%|
|26|16|9,0 s|2.874 · 57,48%|
|27|15|8,4 s|3.633 · 72,66%|

## Replay do primeiro duelo

Clique em **Ver replay** e avance golpe a golpe ou arraste a barra. Cada passo reúne os ataques que ocorreram no mesmo instante. **Final** mostra como a luta terminou. O replay usa a primeira luta da semente escolhida. O gráfico de vitórias resume todas as lutas da rodada.

## Modelo

Ambos atacam no instante zero. Os intervalos são em milissegundos. Um crítico dobra o dano. Acertos simultâneos são resolvidos juntos, inclusive no segundo 60. Nocaute duplo ou tempo esgotado sem vencedor resulta em empate. Primeiro se testa a esquiva, depois o crítico. A semente reproduz a sequência pseudoaleatória. Inverter os lados muda a ordem dos sorteios, então os números podem variar.

A análise de golpes ignora esquivas e críticos. As simulações ignoram posicionamento, defesa, habilidades e decisões humanas. Os personagens do exemplo são fictícios. O aplicativo não altera projetos do Roblox.

## Cenários e privacidade

- Até 50 cenários por navegador, armazenados localmente. Podem desaparecer ao limpar dados do navegador ou trocar de dispositivo. No modo offline o suporte a armazenamento local depende do navegador.
- Em **Compartilhar**, baixe JSON para preservar os nomes dos dois lutadores. O link inclui somente valores numéricos e exige acesso ao site. Cole o código em **Cenários** para carregar o mesmo duelo offline.
- JSON v1 aceita arquivos de até 16 KB com `version` igual a 1, `names` com dois textos de até 22 caracteres e `values` com doze inteiros. Ordem por lado A e depois B — vida, dano, intervalo em ms, crítico em %, esquiva em %. Os últimos dois são simulações e semente.
- CSV usa ponto e vírgula e ponto decimal. A exportação Luau contém apenas os atributos numéricos.

## Outras ferramentas

| Aba | Resultado | Hipótese |
|---|---|---|
|Economia|Partidas, minutos e saldo após a compra|Recompensa fixa, saldo sem gastos intermediários|
|Loot|Chance de pelo menos um item e tentativas até 90%|Sorteios independentes com chance constante|
|XP|Experiência acumulada e missões até o nível desejado|Custo cresce em passos fixos a partir do nível 1|
|Ranking|Elo dos dois lados na vitória, derrota ou empate|Mesma constante K para ambos, sem piso|

As barras e o CSV dessas abas representam exemplos ao redor dos parâmetros escolhidos.

## Desenvolvimento

Use Node.js 20 ou superior. Rode `node test.cjs` para os cálculos, sem dependências. Para testar a interface em DOM simulado, instale `npm install --no-save --no-package-lock jsdom@26` e rode `node ui.test.cjs`. Esse teste não verifica a renderização visual.

## English

Offline, Brazilian Portuguese game balance toolkit. Open the HTML file directly. Compare seeded duels, inspect damage thresholds, swap fighters, save presets, transfer JSON scenarios and export CSV or Luau. Other tabs cover store pacing, loot probability, XP and Elo. Run `node test.cjs` for the dependency-free regression suite. For optional DOM tests, install jsdom 26 and run `node ui.test.cjs`. See [contribution guide](CONTRIBUTING.md). MIT license.
