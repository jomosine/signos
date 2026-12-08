# Signos — Mota Neto Sistemas Inteligentes

Programa simples para determinar o signo de acordo com a data de nascimento.

## Funcionalidades

- **Consulta por data de nascimento**: identifica o signo solar, elemento regente, planeta regente, modalidade, afinidades e traços marcantes.
- **Tema dinâmico por elemento**: adapta a paleta visual automaticamente para **Fogo**, **Terra**, **Ar** ou **Água**.
- **Constelações e animações cósmicas**: campo de estrelas em Canvas com parallax, anéis orbitais animados, desenho em SVG da constelação do signo selecionado e as 12 constelações integradas discretamente ao plano de fundo.
- **Resumo de aniversário**: exibe a data formatada, idade atual, contagem regressiva para o próximo aniversário e aviso de transição para datas limítrofes (cúspide).
- **Explorador dos 12 signos**: grade interativa para consultar qualquer signo e opção **Sortear uma data** para testes rápidos.

## Como usar

1. Abra o arquivo `index.html` diretamente no navegador (ou sirva a pasta com qualquer servidor estático).
2. Informe sua data de nascimento e clique em **Descobrir signo**.

## Testes

Execute os testes unitários com Node.js:

```bash
node zodiac.test.js
```
