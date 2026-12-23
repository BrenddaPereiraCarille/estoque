\# Retrospectiva do projeto Controle de Estoque



\## Números



\- 18 tarefas planejadas no Kanban, todas concluídas

\- 62 testes automatizados em 10 suítes

\- Lighthouse: Desempenho 100, Acessibilidade 100, Boas práticas 96, SEO 90



\## O que funcionou



\- \*\*Testes antes da função (TDD).\*\* Escrever o teste primeiro me obrigou a pensar nas regras (saldo negativo, código duplicado, edição do saldo) antes de programar.

\- \*\*Regras separadas da tela.\*\* Manter `dados.js` sem acesso ao DOM tornou os testes simples e deixou a interface mais fácil de mexer.

\- \*\*Pequenas entregas.\*\* Dividir em tarefas curtas deixou claro o próximo passo a cada momento.

\- \*\*Lighthouse no final.\*\* Rodar a auditoria encontrou um problema real de contraste no menu.



\## O que travou



\- \*\*Colagens no editor.\*\* Algumas vezes o código foi colado duplicado ou pela metade, e a função apareceu declarada duas vezes. Aprendi a conferir com `grep` e a substituir o arquivo inteiro quando necessário.

\- \*\*Cache do navegador.\*\* Mudanças em JavaScript não apareciam até eu desativar o cache e atualizar com Ctrl+F5.

\- \*\*API sem CORS.\*\* A REST Countries passou a redirecionar para um arquivo estático sem o cabeçalho de CORS, e o Projeto 4 precisou trocar para a PokéAPI.

\- \*\*Git.\*\* Errei a ordem entre `add` e `commit`, esqueci a URL do remote e comitei um arquivo por engano.

\- \*\*Formulários abertos juntos.\*\* Cadastro e movimentação apareciam ao mesmo tempo até eu controlar qual fica aberto.



\## O que aprendi



\- Funções que alteram dados devolvem um novo estado, sem mexer no original. Isso facilita testar e evita erros difíceis de achar.

\- O saldo só muda por entradas e saídas, então o histórico sempre bate com o saldo.

\- Desativar um produto em vez de apagar preserva o histórico.

\- Tratar erros do `localStorage` evita que a tela quebre quando o armazenamento falha.

\- Acessibilidade vai além de cores bonitas: labels, mensagens de erro, contraste e navegação por teclado fazem diferença.



\## O que faria diferente



\- Criaria o arquivo inteiro de uma vez, em vez de colar pedaços.

\- Verificaria o cache antes de testar qualquer mudança de JavaScript.

\- Faria commit ao final de cada tarefa, sem acumular mudanças.

\- Testaria com leitor de tela, não só com o Lighthouse.



\## Próximos passos



\- Criar a tela de Alertas, que hoje leva ao painel.

\- Ligar o botão "Novo produto" do menu diretamente ao formulário.

\- Publicar o projeto no GitHub Pages.

\- Trocar o localStorage por um banco de dados, para compartilhar o estoque entre pessoas e dispositivos.

\- Fazer a verificação com leitor de tela e corrigir os botões sem nome do produto no `aria-label`.

