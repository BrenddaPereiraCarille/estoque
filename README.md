\# Controle de Estoque



Sistema web para controle de estoque: cadastro de produtos, entradas e saídas com bloqueio de saldo negativo, alerta de estoque baixo, histórico de movimentações e painel com gráficos. Feito com HTML, CSS e JavaScript puros, sem frameworks. Os dados são salvos no próprio navegador.



\## Funcionalidades



\- Cadastro e edição de produtos (nome, código único, categoria, preço e quantidade mínima)

\- Entrada e saída de estoque com observação opcional. Saídas maiores que o saldo são bloqueadas

\- Produtos abaixo do mínimo aparecem sinalizados na lista

\- Busca por nome ou código, sem diferença de maiúsculas e acentos

\- Tela de detalhe com os dados do produto e o histórico de movimentações, do mais recente para o mais antigo

\- Desativação de produto sem apagar o histórico

\- Painel com valor total em estoque, produtos ativos, produtos em alerta, movimentações dos últimos 7 dias, gráfico de saldo por produto e gráfico de valor por categoria

\- Dados salvos no navegador, com mensagem de erro caso não seja possível salvar



\## Tecnologias



\- HTML5, CSS3 (grid e `conic-gradient`) e JavaScript

\- Jest para testes automatizados

\- Git e GitHub

\- Lighthouse para desempenho, acessibilidade, boas práticas e SEO



\## Estrutura



```

dados.js            regras de negócio puras, sem acesso ao DOM, testáveis

armazenamento.js    leitura e gravação no localStorage, com tratamento de erro

ui.js               lista de produtos, formulário de cadastro, busca e painel

movimentacao.js     formulário de entrada e saída

detalhe.js          tela de detalhe e desativação de produto

index.html          estrutura da página

style.css           estilos

\*.test.js           testes do Jest

```



\## Como rodar



É preciso ter o Node.js instalado (para os testes).



```bash

git clone https://github.com/BrenddaPereiraCarille/estoque.git

cd estoque

npm install

npx --yes http-server -p 8000

```



Depois abra `http://localhost:8000` no navegador. Deixe o terminal aberto enquanto usa o sistema.



\## Testes



```bash

npm test

```



São 62 testes em 10 suítes, cobrindo cadastro, movimentações, alertas, busca, histórico, edição, desativação, valor total, persistência e cálculos do painel.



\## Decisões técnicas



\- \*\*Regras separadas da interface.\*\* As regras ficam em `dados.js`, sem acesso ao DOM. Assim podem ser testadas com Jest, sem abrir o navegador.

\- \*\*Funções que alteram dados devolvem um novo estado.\*\* `aplicarMovimentacao`, `desativarNoEstado` e `editarProduto` não mexem no objeto original. Isso evita efeitos colaterais difíceis de encontrar.

\- \*\*Saldo só muda por entradas e saídas.\*\* `editarProduto` recusa qualquer alteração direta no saldo. Assim o histórico sempre bate com o saldo atual.

\- \*\*Desativar em vez de apagar.\*\* Ao desativar um produto, o histórico continua salvo e consistente.

\- \*\*Persistência isolada.\*\* `armazenamento.js` cuida do localStorage e trata falhas, como dados corrompidos ou armazenamento cheio. Em vez de quebrar a tela, mostra uma mensagem.

\- \*\*Proteção contra injeção de HTML.\*\* Nomes e categorias são inseridos com `textContent`, nunca com `innerHTML`.

\- \*\*Delegação de eventos.\*\* Um único listener na lista trata os botões de todos os produtos.

\- \*\*Gráficos sem biblioteca.\*\* As barras usam largura em porcentagem e a rosca usa `conic-gradient`.



\## Acessibilidade



\- \[x] Todos os campos de formulário têm label associado

\- \[x] Mensagens de erro usam `role="alert"`, e avisos usam `aria-live`

\- \[x] Contraste verificado pelo Lighthouse, com ajuste no texto do menu lateral

\- \[x] Botão do menu com `aria-expanded` e `aria-label`

\- \[x] Navegação por teclado, com botões e links nativos

\- \[x] Estados vazios com mensagem explicativa

\- \[ ] Teste com leitor de tela (pendente)

\- \[ ] Botões de ação com o nome do produto no `aria-label` (pendente)



\## Lighthouse



Resultado na versão atual, rodando em `localhost`, modo desktop:



| Desempenho | Acessibilidade | Boas práticas | SEO |

|:---:|:---:|:---:|:---:|

| 100 | 100 | 96 | 90 |



\## Prints



!\[Lista de produtos](prints/lista.png)

!\[Formulário de cadastro](prints/formulario.png)

!\[Painel](prints/painel.png)

!\[Detalhe do produto](prints/detalhe.png)



\## O que faria diferente



\- \*\*Criaria a tela de Alertas.\*\* Hoje o link "Alertas" leva ao painel.

\- \*\*Ligaria o botão "Novo produto" do menu ao formulário.\*\* Hoje ele só leva à tela de estoque.

\- \*\*Usaria um banco de dados.\*\* Hoje os dados ficam no navegador de cada pessoa, sem compartilhamento.

\- \*\*Geraria IDs com `crypto.randomUUID()`.\*\* Hoje a função usa `Date.now()` com `Math.random()`.

\- \*\*Publicaria no GitHub Pages\*\*, para usar sem rodar o servidor local.

\- \*\*Testaria com leitor de tela\*\*, para validar a acessibilidade além do Lighthouse.



\## Autora



Brendda Pereira Carille

