DIÁRIO DO TÉCNICO — VERSÃO 1.76.0

O QUE ESTÁ INCLUÍDO
- index.html, app.js e styles.css: o aplicativo. Envie os três juntos.
- manifest.json: instalação como PWA (os ícones ficam na pasta icons/).
- service-worker.js: cache offline (os escudos e as taças ficam na pasta assets/).
- ATENÇÃO: este pacote traz só estes 4 arquivos. As pastas icons/ e assets/ não vêm aqui: mantenha as que já estão no repositório e substitua apenas index.html, service-worker.js, manifest.json e README.txt.
- A interface está em português.

PUBLICAR NO GITHUB PAGES
1. Crie um repositório no GitHub.
2. Envie todos os arquivos e pastas deste pacote, mantendo a estrutura.
3. No repositório, abra Settings > Pages.
4. Em Build and deployment, selecione Deploy from a branch, escolha a branch main e a pasta /(root), e salve.
5. Depois da publicação, abra o endereço HTTPS do GitHub Pages no Chrome do Android e escolha Instalar app ou Adicionar à tela inicial.

ATUALIZAR UMA VERSÃO
1. Faça um backup dos dados pelo app antes de trocar arquivos.
2. No mesmo repositório, envie os arquivos atualizados para os mesmos caminhos. Normalmente, substitua index.html e service-worker.js; inclua também qualquer arquivo novo ou atualizado em assets/ e icons/.
3. Confirme o commit na branch usada pelo GitHub Pages.
4. Aguarde o Pages publicar. Feche e abra o app ou atualize a página para carregar a nova versão.
5. Mantenha o mesmo endereço do app. Não limpe os dados do site: as carreiras ficam armazenadas localmente neste navegador e aparelho.

DADOS E BACKUPS
- A carreira fica no armazenamento local do navegador. Publicar uma versão nova no GitHub não transfere os dados entre aparelhos.
- Em Configurações > Backup dos dados, baixe o arquivo JSON do backup.
- Para levar a carreira a outro aparelho, abra o app no destino e restaure o arquivo JSON (ou use a sincronização com a nuvem, descrita no fim deste arquivo).
- O backup inclui os dados da carreira e imagens personalizadas. Para usar a mesma carreira em vários aparelhos, prefira a sincronização com a nuvem; o backup em arquivo continua valendo como cópia extra.

RECURSOS DESTA VERSÃO
- Versão 1.57.0: Torneio de pré-temporada; troca de competição na edição; botão Copiar escalação; siglas no calendário; troca de jogadores; janela nos empréstimos.
- Versões anteriores: ver CHANGELOG.md.

FONTES DO RANKING
- Referência: IFFHS, ranking mundial de clubes: https://www.iffhs.com/
- Referência: CONCACAF, atualização de 9 de setembro de 2026: https://www.concacaf.com/competitions/champions-cup/news/toluca-fc-leads-the-latest-concacaf-club-rankings
- Opta explica seu ranking global Elo, disponível em https://theanalyst.com/articles/power-rankings-your-club-ranked. O ranking do app usa os snapshots publicados acima e não busca a classificação diária da Opta.

OBSERVAÇÕES SOBRE O USO OFFLINE
- Para instalar como PWA, publique o app em HTTPS e abra-o online pelo menos uma vez.
- O app pode abrir offline depois que os arquivos forem armazenados pelo navegador. A fonte Barlow do Google pode precisar de conexão.
- Os dados e imagens adicionados no app ficam neste navegador/aparelho até exportar um backup.
- O app pede ao navegador armazenamento persistente, para reduzir o risco de limpeza automática. Em Configurações > Backup dos dados aparece se a proteção foi concedida; ela é mais provável com o app instalado na tela inicial.
- Se um escudo ou uma taça não carregar, o app mostra as iniciais do clube ou uma taça desenhada no lugar. Para ver as imagens, confirme que a pasta assets/ foi enviada ao GitHub com os nomes em minúsculas (ex.: assets/clubs/ars.png). Só 32 clubes têm escudo embutido; nos demais, use Configurações para adicionar o escudo.
- Se a rede demorar mais de 3 segundos, o app abre pela cópia guardada e se atualiza em segundo plano.
- A cada versão nova, atualize APP_VERSION no início do service-worker.js para o mesmo número do index.html.

SINCRONIZAÇÃO COM A NUVEM (OPCIONAL, GRATUITA)
Serve para usar a mesma carreira em outro celular ou no computador, entrando com e-mail e senha. Os dados ficam no seu próprio projeto do Firebase (Google). O plano gratuito (Spark) não pede cartão e é suficiente para este app.

Passo a passo (faça uma vez, de preferência no computador):
1. Abra console.firebase.google.com, entre com a sua conta Google e clique em Criar projeto. Dê um nome (ex.: diario-tecnico). O Google Analytics pode ficar desativado.
2. No menu da esquerda, abra Authentication, clique em Começar, vá em Método de login, escolha E-mail/senha, ative a primeira chave (não a de link por e-mail) e salve.
3. No menu, abra Realtime Database, clique em Criar banco de dados, escolha o local (pode ser o padrão) e inicie no modo bloqueado.
4. Na aba Regras do Realtime Database, apague tudo, cole o texto abaixo e clique em Publicar:
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
5. Volte à Visão geral do projeto, clique no ícone </> (Web), registre um app (qualquer apelido, sem Hosting) e copie o valor de apiKey (começa com AIza). O endereço do banco aparece na aba Dados do Realtime Database, no topo, e termina em firebaseio.com ou firebasedatabase.app.
6. Monte o código de conexão juntando os dois com ponto e vírgula, sem espaços: chave;endereço (ex.: AIzaSy...;https://nome-default-rtdb.firebaseio.com).
7. No app, abra Configurações, Sincronizar com a nuvem, cole o código e toque em Salvar código. Digite um e-mail e uma senha (mínimo 6 caracteres) e toque em Criar conta.
8. Em outro aparelho: instale o app, cole o mesmo código, escolha Entrar com o mesmo e-mail e senha. Os dados da carreira aparecem sozinhos.

Como funciona: ao abrir o app e depois de alterações, ele sincroniza sozinho (dá para desligar). Se os dois aparelhos mudarem coisas diferentes antes de sincronizar, o app pergunta qual versão manter, e, se você escolher a nuvem, o app antes baixa um backup deste aparelho. O backup em arquivo continua valendo como proteção extra. A senha não é guardada no aparelho, só a sessão.


ATUALIZAÇÃO v1.16.0+ (INDEXEDDB & RESTAURAÇÃO POR TEXTO):
- Escudos e imagens personalizadas são armazenados no IndexedDB nativo do navegador, eliminando o limite de 5 MB do localStorage.
- Caixa de texto direta para restauração de backups (.json): permite colar o código diretamente no app caso o seletor de arquivos apresente limitações no aparelho. Ela continua disponível em Configurações > Backup dos dados.






