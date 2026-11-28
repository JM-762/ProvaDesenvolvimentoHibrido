
# Catálogo — Prova A2 de Desenvolvimento Híbrido

> Aplicativo Expo (React Native) herdado de outra equipe e refatorado para funcionamento completo, persistência offline e segurança. Lista produtos da API [DummyJSON](https://dummyjson.com/products), exibe detalhes com avaliações em tempo real via **Cloud Firestore** e permite gerenciar favoritos localmente com **AsyncStorage**.

---

## Aluno

* **Nome:** João Pedro Sousa Martinho
* **Matrícula:** 1250122308

---

## Como rodar

1. Instale as dependências do projeto:
   ```bash
   npm install

```

2. Inicie o servidor de desenvolvimento do Expo:
```bash
npx expo start

```


3. Escolha o ambiente de execução no terminal:
* **Navegador (Web):** pressione `w`
* **Emulador Android:** pressione `a`
* **Dispositivo físico:** escaneie o QR Code com o aplicativo **Expo Go**



---

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
| --- | --- | --- |
| **`App.js`** | Importava e registrava `ProdutoScreen` (`./src/screens/ProdutoScreen`), arquivo inexistente no projeto. | Atualizei a importação e a rota `Detalhe` para `DetalheScreen` (`./src/screens/DetalheScreen`). |
| **`App.js`** | A árvore de navegação não estava envolvida pelo `FavoritosProvider`, fazendo `useFavoritos()` retornar `null` e quebrar a `ListaScreen`. | Envolvi o `NavigationContainer` com `<FavoritosProvider>` (`src/context/FavoritosContext`). |
| **`src/screens/ListaScreen.js`** | Ao navegar para `Detalhe`, enviava o parâmetro `{ id: item.id }`, enquanto `DetalheScreen` esperava `{ produtoId }`. | Ajustei a chamada para `navigation.navigate('Detalhe', { produtoId: item.id })`. |

---

## Questao 2 - Avaliacoes no Firebase

* **ID do meu projeto Firebase:** `provacaio-a2-catalogo`
* **Coleção configurada:** `avaliacoes` (campos `produtoId`, `nota` e `comentario`)

---

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
| --- | --- | --- | --- |
| **`src/services/sessao.js`** | O token de sessão (`tok_email_timestamp`) era gravado em texto plano no `AsyncStorage`, ficando exposto no `Local Storage` do navegador. | Exposição de credencial/token de sessão, permitindo leitura indevida no armazenamento local ou sequestro de sessão via XSS na web. | Substituí o `AsyncStorage` por `expo-secure-store` (armazenamento criptografado no mobile), mantive o token apenas em memória na web e removi a chave antiga do `AsyncStorage`. |
| **`src/screens/DetalheScreen.js`** | O `useEffect` iniciava um `setInterval` a cada 30s sem retornar função de limpeza (*cleanup*). | Vazamento de memória (*memory leak*), acúmulo de timers ativos em segundo plano após navegar entre telas e requisições duplicadas na rede. | Armazenei a referência do temporizador e adicionei `return () => clearInterval(intervalo)` no encerramento do `useEffect`. |

---

## Melhorias Complementares (Questões 3 e 5)

* **Proteção de Credenciais (`.gitignore` e `firebaseConfig.js`):** Chaves do Firebase isoladas em `src/services/firebaseConfig.js` e bloqueadas no `.gitignore` para não expor credenciais no histórico do GitHub.
* **Feedback de Rede (`ListaScreen.js` e `api.js`):** Validação de `resposta.ok` nas requisições `fetch`, exibição do indicador `"Carregando..."` durante a busca e tratamento visual de erro quando não há conexão com a internet.
