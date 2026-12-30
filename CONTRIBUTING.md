# Como contribuir

Para relatar um erro, informe os atributos dos dois lados, o número de simulações, a semente e o resultado esperado e observado. O CSV ajuda a reproduzir o caso.

Para propor uma mudança, explique o problema e inclua um exemplo. Se alterar o cálculo, acrescente um caso em test.cjs e rode `node test.cjs`. Para mudanças visuais, confira a tela em celular e desktop. Mantenha o funcionamento offline.

## Seu primeiro pull request

1. Escolha uma [tarefa aberta](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab/issues) e veja se alguém já está trabalhando nela. Comente com o que pretende testar.
2. Faça um fork e crie uma branch para sua mudança. Abra index.html diretamente no navegador. O projeto funciona sem servidor ou instalação de pacotes.
3. A lógica de combate fica no bloco engine. O segundo script conecta o formulário aos resultados. O arquivo test.cjs usa o motor da própria página.
4. Rode `node test.cjs` com Node 20 ou superior. Confira os botões de 26 e 27 de dano e o botão Restaurar. Se mudar o modelo de combate, explique por que os valores mudaram.
5. Abra um pull request para main. Relacione a tarefa com `Closes #N`, trocando N pelo número da tarefa. Descreva os resultados antes e depois e qualquer limitação que identificar.

## English

Pick an [open issue](https://github.com/Amaralzinhocraft/KORVUS-Duel-Lab/issues) and comment with your approach. English is welcome. Fork the repo, create a branch and open index.html locally. Run `node test.cjs` with Node 20 or later. Include a reproducible example and describe how you tested your change in your pull request. Keep the simulator usable offline.
