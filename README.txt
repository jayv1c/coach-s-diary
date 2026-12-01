DIÁRIO DO TÉCNICO — VERSÃO 1.36.7

O QUE ESTÁ INCLUÍDO
- index.html: aplicativo completo.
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
- Versão 1.36.7: correção grave no salvamento de partidas. Ao editar uma partida já registrada (atuação de jogador, adversário, data, competição, fase, placar) ou marcar quem atuou, o app dava o erro "mode is not defined" (sobra do seletor Avisos do Jornal, removido na 1.36.2) antes de gravar, e a alteração se perdia ao fechar o app. Agora o aviso do Jornal usa o modo padrão (só destaques) e, mesmo que algo falhe no Jornal, a partida é sempre gravada.
- Versão 1.36.6: IDs de novos jogadores conferem os já existentes em todas as temporadas, evitando colisões após restauração/importação; quando o registro de atuações por partida estiver desligado, o formulário informa que os números não serão calculados automaticamente.
- Versão 1.36.5: Calendário para celular: quadrados mais compactos, fase alinhada no topo sem fundo fosco, escudos e indicadores menores.
- Versão 1.36.4: Cartões de partidas no celular ajustados para nomes longos: escudos e placar mantêm posições próprias, e os nomes são cortados com reticências sem se sobrepor.
- Versão 1.36.3: Registro de partida: o envio padrão do formulário é cancelado desde o início e erros ao gerar notícias ou atualizar o calendário deixam de interromper o salvamento da partida.
- Versão 1.36.2: Jornal: marcos de jogos, gols, vitórias e estatísticas de jogadores passam a priorizar marcas acumuladas maiores; resultados mostram competição e fase; notícias de títulos de outros clubes deixam de aparecer; removido o seletor Avisos do Jornal. Calendário: fase anterior bloqueada e próxima fase selecionada; impede dois jogos/compromissos no mesmo dia; edição permite mudar data; sigla da fase aparece no canto superior direito dos dias.
- Versão 1.36.1: Regulamentos simplificados. O botão de edição fica apenas em Configurações; Clubes aparece em todas as competições, Rodadas e Jogos da fase numerada aparecem quando aplicáveis, e a descrição atualiza os números quando a unidade corresponde; se o regulamento expressa a contagem em outra unidade, o texto permanece como está. As fases já registradas são preservadas. Também removidos estilos sem referência confirmada no HTML/JavaScript.
- Versão 1.36.0: (1) Ferramenta de regulamento das competições. Você edita a descrição, as rodadas e as fases de qualquer competição, sem depender de atualização do app. Onde: em Resumo, Campeonatos, o botão Regulamento em cada cartão de competição; em Configurações, a caixa Regulamentos das competições (com busca, + Nova competição e Restaurar todos os padrões); e, ao registrar uma partida, o botão Editar regulamento desta competição, logo abaixo da linha Regra. As fases são montadas em blocos: Rodadas (por exemplo 34 ou 38), Jogos numerados (por exemplo Fase final, 5 jogos), Mata-mata ida e volta e Fase única, que podem ser reordenados e excluídos. As competições que já existem são lidas em blocos exatos e Restaurar padrão volta ao original. Vale por carreira (cada carreira pode seguir uma versão do jogo), entra no backup e na nuvem e não altera partidas já registradas. Nas competições europeias de formato antigo as fases ficam fixas e só a descrição é editável. (2) O padrão da Süper Lig passou a 18 clubes e 34 rodadas, como na temporada atual. (3) O Histórico por competição ganhou as linhas divisórias, como o Histórico geral.
- Versão 1.35.0: Estatísticas reorganizada, tudo sob os mesmos filtros do topo (temporada, competição e mando). (1) Um bloco só, Destaques, com 9 cartões: Artilheiros, Assistências, Participações em gol, Mais jogos, Mais minutos, Mais defesas, Melhor G+A/90, Maior nota média e Mais prêmios ★ de melhor da partida (saíram as versões repetidas Melhor nota e G+A por jogo). O nome do jogador abre o perfil. (2) Um bloco só, Recordes: maior goleada, pior derrota, sequências invicta e de vitórias, invicto agora, hat-tricks e, com todas as temporadas, a temporada com mais gols; mostra a temporada de cada recorde quando o filtro é carreira toda. (3) Um bloco só, Retrospecto contra adversários, com os botões Por adversário e Por nível, ambos com J, V, E, D, Gols e Aprov. (4) A Lista de observação foi para uma subaba de Mercado, Observação. (5) A Participação nas competições foi para Histórico, Por competição: um cartão para a temporada escolhida ou um por temporada quando é Todas as temporadas, seguindo as barras de Competição e Temporada. (6) Removida a caixa Gráficos (aproveitamento por temporada e evolução do overall) e o código que só ela usava. O tratador único onAct agora também cuida de perfil, retrospecto, busca de adversário e lista de observação.
- Versão 1.34.0: (1) Escalações salvas. Na aba Partidas, Escalação, o bloco Escalações salvas guarda a escalação atual (formação, titulares e posições ajustadas) com um nome. Cada uma tem Usar e, em Opções, Atualizar com a atual, Renomear e Excluir. Ao registrar uma partida, os nomes das escalações salvas aparecem como botões no topo do formulário e no aviso Revise a escalação; tocar em um nome faz dela a escalação atual do jogo, e a salva só muda se você usar Atualizar. Se algum jogador da salva saiu do elenco, o espaço fica vago e o app avisa. (2) Categoria de base. A aba Elenco agora tem duas subabas, Elenco principal e Base. Na Base você adiciona jovens (nome, número, nacionalidade, posição, idade, overall, potencial e pé), ordena por potencial, overall, idade, posição ou nome, filtra por setor, edita pelo ✎, sobe o jovem para o elenco principal ou o dispensa (com Desfazer). A base não aparece na escalação nem nas estatísticas, acompanha o backup e a nuvem e vem para a temporada seguinte com +1 de idade, ao fechar a temporada ou ao importar o elenco. (3) O tratador único de eventos onAct, que já cuidava da cor das caixas, agora cuida também desses botões, campos e formulários, por data-action.
- Versão 1.33.0: (1) Overall colorido só no número, em negrito, em 5 faixas: até 59 vermelho, 60–69 laranja, 70–79 amarelo, 80–89 verde, 90 ou mais azul-esverdeado. Aparece na coluna Overall do Elenco, na tabela de estatísticas dos jogadores e no histórico do jogador. As cores mudam sozinhas entre os temas claro e escuro para manter a leitura. (2) Nova opção Cor das caixas escuras em Configurações, Aparência (vale só para o aparelho): Padrão, Grafite, Azul, Musgo, Claro, Igual ao cabeçalho ou qualquer cor pelo seletor. Vale para a caixinha de competição, o painel do Resumo e o painel do topo; o cabeçalho continua com o seu próprio seletor. O texto da caixa muda sozinho para ficar legível. (3) Logos de competição em caixas escuras ganham uma base clara atrás, que some quando a caixa é clara. (4) Primeiro uso de data-action: um único tratador de eventos no documento (registrado para click e change) cuida da escolha da cor das caixas.
- Versão 1.32.3: correção na sincronização com a nuvem e no backup em arquivo. Depois de reabrir o app, só as logos de competição e os troféus da carreira atual entravam na nuvem e no backup; os das outras carreiras ficavam de fora (por isso não apareciam em outro aparelho). Agora as imagens de todas as carreiras são carregadas na abertura e entram na nuvem e no backup. Remover uma logo ou um troféu continua valendo (não volta no backup nem na nuvem).
- Versão 1.32.2: (1) se uma imagem (escudo ou logo) não puder ser guardada no aparelho, por exemplo com o armazenamento do navegador bloqueado no modo privado, o app agora avisa na hora; antes ela sumia ao recarregar sem aviso. Na restauração de backup, o aviso que já existia (algumas imagens não puderam ser salvas) passa a valer também nesse caso. (2) Limpeza do CSS, sem mudar o visual: removidos blocos @media(max-width:560px) repetidos (de 5 para 2) e regras duplicadas de .comp-stat-*, .roster-table, .hpc-pen e #app .hlist .hrow, mantendo sempre o valor que já prevalecia.
- Versão 1.32.1: correção na tela de atuação do jogador. Os números de Gols e Assistências ficavam invisíveis ao lado dos botões − e ＋ (o campo ficava estreito demais). Agora Gols, Assistências, Cartões amarelos e Cartões vermelhos têm uma linha própria, com número grande e botões − e ＋ (amarelo vai até 2 e vermelho até 1; digitar o número continua possível). Também foi corrigida a grade do formulário dessa tela, que ficava espremida numa coluna estreita e deixava os botões Cancelar e Salvar atuação apertados.
- Versão 1.32.0: na busca de adversário, clube e competição, os mais usados recentemente aparecem no topo, em um bloco Recentes (primeiro os adversários dos jogos nos campos de partida; primeiro os clubes das transferências nos campos de transferência), seguido de Todos. Ao digitar, a busca funciona como antes. Na atuação do jogador, Gols e Assistências ganharam botões − e ＋ ao lado do campo; continua possível digitar o número direto. Não passa de zero (zero volta ao campo vazio).
- Versão 1.31.0: empréstimos. Ao adicionar um jogador no Elenco há o campo Situação: contrato com o seu clube, emprestado ao seu clube ou seu jogador emprestado a outro clube. Nos empréstimos você escolhe o clube, a duração (6 meses, 1 ano ou 2 anos) e se há opção de compra, com o valor em milhões. O mesmo vale ao registrar Empréstimo recebido ou cedido em Transferências. Jogador emprestado ao seu clube ganha o selo EMP e uma linha com clube, duração e opção de compra; no ✎ dá para ajustar tudo e usar Comprar jogador (registra uma compra pelo valor da opção e ele fica no elenco). Jogador seu emprestado a outro clube aparece em Saíram do clube, com Clube comprou (registra a venda) e Voltou ao clube. Apagar a compra ou a venda na aba Transferências desfaz e restaura o empréstimo. Na virada de temporada (Fechar temporada ou Importar jogadores): empréstimo de 6 meses ou 1 ano termina no fim da temporada (o jogador recebido sai do elenco, a menos que você o compre antes; o seu volta ao elenco); empréstimo de 2 anos continua com 1 ano restante. Carreiras e backups antigos continuam funcionando. Também: a barra do topo agora tem o mesmo visual (pílula da temporada) em qualquer carreira, independente do número de temporadas; removida a caixa Forma recente da tela inicial (as bolinhas de Últimos jogos continuam no painel); a janela de busca no celular agora trava a tela de trás e não deixa faixa branca no topo ao abrir o teclado.
- Versão 1.30.0: novo tema "Preto puro" (fundo preto, bom para telas OLED); opção de tamanho Compacto (reduz botões, campos e textos neste aparelho); "Forma recente" na tela inicial (últimos 5 jogos em V/E/D e o próximo jogo agendado no calendário); botão rápido "＋ Partida" nas outras abas, que pode ser desligado em Configurações > Aparência.
- Versão 1.29.0: na aba Ranking, três caixas novas no fim: Recordes da carreira (maior goleada e derrota, maiores sequências, artilheiro, hat-tricks e temporada com mais gols, calculados das partidas registradas), Metas da diretoria (objetivos de cada temporada, com marcação de cumpridas) e Lista de observação (jogadores que você quer contratar, valem para a carreira toda). Tudo entra no backup e na nuvem.
- Versão 1.28.0: as temporadas não têm mais limite de ano. Ao criar a carreira você digita o ano inicial (qualquer ano de 1000 a 9999) e vê o nome da temporada antes de confirmar. No seletor de temporadas há "Outra temporada (qualquer ano)…"; corrigir o nome e fechar a temporada também usam o campo de ano. O calendário mostra o período da temporada (europeia: 01/07 a 30/06; brasileira: 01/01 a 31/12), marca o dia de hoje e rejeita datas impossíveis como 31/02. Nova opção em Configurações: Verificar dados (só mostra inconsistências, não altera nada).
- Versão 1.27.2 (correções): nova carreira europeia que começa em 2026/27 não vira mais 2021/22; o backup em arquivo com carreira arquivada agora pode ser restaurado; Arquivar espera o backup ser gerado e só arquiva se ele for baixado; na restauração as imagens só são gravadas depois dos dados e carreiras que não estão no backup são removidas (não na restauração pela nuvem); o backup e a nuvem não levam mais a chave do Firebase nem o e-mail (cole o código de conexão de novo em um aparelho novo); valores como "R$ 10", "12,5M" e "1.500,50" agora são lidos corretamente; a caixa de colar o texto do backup usa as cores do tema; Configurações abre mais leve (as listas de escudos só carregam ao abrir "Bases de dados e skins"); aspas em nomes não quebram mais os botões.
- Versão 1.27: Arquivar carreira (Configurações > Carreiras e Minhas carreiras): compacta os dados, apaga as imagens da carreira, mostra um resumo e permite desarquivar. As arquivadas entram no backup em arquivo, mas não na nuvem.
- Versão 1.26: escudos e imagens de outras carreiras passam a aparecer nas novas carreiras; a temporada do cabeçalho agora pode ser corrigida (toque nela).
- Versão 1.25: Perfil do jogador (evolução de nota e overall, melhores jogos e prêmios) e Destaques da temporada em Estatísticas (minutos, defesas, G+A/90, prêmios e nota média).
- Versão 1.24: botão Prorrogação (só mata-mata, jogo de volta ou jogo único; minutos padrão 120), pênaltis só na volta, lembrete da escalação ao registrar partida (dá para desligar) e minutos como dica apagada.
- Versão 1.23: botão Exportar CSV em Configurações > Backup dos dados; correção do falso conflito ao sincronizar com a nuvem; imagens apagadas junto com a carreira.
- Versões 1.17 a 1.22: sub-aba Escalação (campinho tático) em Partidas, com os titulares já selecionados ao registrar uma partida nova; campos MIN e DEF e coluna G+A/90; melhor da partida (★) e capitão da temporada; ícone de informação (i) nos textos explicativos; Por competição com as mesmas colunas do Histórico geral.
- Sincronização com a nuvem por e-mail e senha (opcional): a mesma carreira em vários aparelhos, usando um Firebase gratuito. Veja o passo a passo na seção SINCRONIZAÇÃO COM A NUVEM, no fim deste arquivo.
- Mata-mata de ida e volta: ao escolher a competição no registro, o adversário e o mando do jogo de volta já vêm preenchidos.
- Nova carreira: escolha o tipo de temporada (europeia, de agosto a maio, como 2026/27, ou brasileira, ano corrido, como 2026) e a temporada em que a carreira começa. As carreiras antigas continuam europeias.
- Finanças: em Transferências há a sub-aba Finanças, onde você lança por temporada a verba de transferência, a verba de salário, o gasto com salário, outras receitas e outros gastos. O app calcula a verba restante, a sobra ou o estouro da folha e o resultado da temporada, e mostra uma tabela com todas as temporadas. Há botão para copiar as verbas da temporada anterior.
- Campeões das competições: agora dá para registrar também o vice, que pontua no ranking de clubes.
- Removidos nesta versão: o seletor de carreira da barra do topo (para trocar de carreira use o ☰, Minhas carreiras), as Cópias automáticas.
- Limpeza geral: removidas funções que não eram mais usadas, corrigido o link "Fonte IFFHS" do ranking (o endereço estava errado) e revisado o fluxo da nuvem, sem erros nos testes.
- Ranking de clubes refeito: base própria com nota para todos os clubes do app. Agora Real Madrid, Barcelona, Bayern, Manchester City, PSG, Liverpool, Arsenal e Inter de Milão têm reputação Mundial, e clubes como o Aston Villa ficam como Continental. Os títulos e vices continuam subindo a reputação.
- Cartão Continuar carreira: o número de jogos agora soma todas as temporadas, inclusive os totais lançados à mão, igual à aba Temporadas.
- Jornal: notícias de fatos que não existem mais (por exemplo, um título apagado) saem sozinhas. Novos marcos: jogos e participações em gols por jogador, assistências, sequência de jogos marcando, gols e vitórias do clube, jogos sem sofrer gols, sequência de ataque e pior derrota da carreira.
- Calendário: a semana começa no domingo, cada competição tem um fundo suave de cor própria e há uma legenda das cores embaixo do calendário.
- Registro de partida, dados do jogador: o 0 de gols, assistências e cartões agora é só uma dica apagada (não precisa apagar nem confirmar; se não preencher, vale 0). Na nota o ponto entra sozinho depois do primeiro número (65 vira 6.5); começando com 1 vale 10. A nota mínima aceita é 3.
- Registro de partida, fases de copa: ao registrar a primeira fase de uma copa, as fases anteriores ficam bloqueadas e a próxima já vem sugerida. Ao ser eliminado (derrota, agregado perdido ou pênaltis), as fases seguintes ficam bloqueadas; se você apagar o jogo, elas voltam.
- Estatísticas > Histórico: novo menu Por competição, com jogos, gols, assistências e G+A de cada jogador por competição, por temporada ou somando todas. Em uma temporada, o ✎ permite lançar os números à mão; o valor lançado substitui o das partidas e entra nos totais do jogador. "Voltar ao automático" desfaz.
- Ranking com pontos para vice e coluna de reputação; no registro de partida aparece favorito, azarão ou equilibrado; em Estatísticas há o desempenho por nível do adversário; o Jornal cita carrasco e azarão.
- Calendário mensal em Partidas: toque no dia para abrir uma janela e marcar os jogos; cada dia mostra o escudo do adversário, V/E/D e C/F (casa ou fora); use Registrar para preencher a partida.
- Balanço da temporada (edição especial): aparece ao fechar a temporada e pelo botão Balanço em Estatísticas > Temporadas. Mostra campanha, competições, artilheiro, assistências, craque, time da temporada (4-3-3 pelas notas), mercado e momentos. É calculado a partir dos dados, sem guardar notícias, e pode ser salvo ou compartilhado como imagem.
- Jornal em edições mensais (pela data das partidas), apenas da temporada atual (notícias de outras temporadas são apagadas): manchete, resultados da semana, números e craque da semana, com navegação entre edições. Partidas sem data entram em uma edição retrospectiva por temporada. Matérias novas: marcos (jogos no comando, gols pelo clube), maior vitória, sequências e primeira vitória sobre um adversário.
- Avisos de destaque: ao registrar algo importante aparece um aviso com o botão Ler; títulos abrem uma edição extra. Uma bolinha em Resumo indica novidades. Em Jornal, no rodapé, escolha entre só destaques, todas as notícias ou desligado.
- Menu inicial ao abrir o app: Continuar carreira, Iniciar nova carreira, Minhas carreiras, Configurações (as mesmas de dentro do jogo), atalho de backup e instalação do app. Em Configurações do menu há a opção de pular o menu ao abrir. Dentro do jogo, o botão ☰ no topo volta ao menu.
- O Jornal publica automaticamente uma matéria curta por partida. As notícias destacam placar e fatos relevantes, como hat-trick, goleada, vitória inesperada, sequência de resultados ou uma atuação individual marcante, sem listar todos os participantes.
- O registro de partida permite informar a data. Ela acompanha o intervalo da temporada (temporada europeia: 1º de julho a 30 de junho; brasileira: 1º de janeiro a 31 de dezembro), aparece no jornal e organiza as matérias por data. A próxima data sugerida é calculada a partir dos jogos já registrados; as datas antigas ficam opcionais para preservar registros anteriores.
- Títulos e transferências de impacto também geram notícias. O jornal tem aparência de página esportiva, mostra seis matérias por página e permite navegar pelo histórico. Entrevistas não são mais exibidas.
- Ao abrir o jornal pela primeira vez, partidas antigas recebem matérias retrospectivas automaticamente.
- Em Estatísticas > Temporadas > Campeões das competições, registre o vencedor de um torneio mesmo quando seu time não participou. Isso influencia o ranking interno.
- A nota-base do ranking é uma estimativa própria do app para a grandeza e a força atual de cada clube (de 0 a 100, ajustada para no máximo 85), feita com referência em rankings reais, na tradição do clube e no nível da liga. Todos os clubes da base do app têm nota própria. Títulos e vice-campeonatos registrados somam um bônus de até 15 pontos (vice vale 40% do título), então a nota máxima é 100. A reputação (Local, Regional, Nacional, Continental, Mundial) combina a nota-base com os títulos e vices, que pesam mais nela, e evolui ao longo da carreira. São dados offline e não se atualizam sozinhos.
- O ranking inclui os clubes da base do app e equipes adicionais da CONCACAF, com busca e colunas para nota-base, bônus, nota total e títulos.
- Estatísticas por temporada, competição e mando, gráficos recolhíveis, retrospecto de adversários com busca e importação de jogadores de temporadas anteriores.
- Escudos de clubes, logos de competições e imagens de taças são armazenados separadamente.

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

Como funciona: ao abrir o app e depois de alterações, ele sincroniza sozinho (dá para desligar). Se os dois aparelhos mudarem coisas diferentes antes de sincronizar, o app pergunta qual versão manter, e a versão descartada neste aparelho fica nas cópias automáticas. O backup em arquivo continua valendo como proteção extra. A senha não é guardada no aparelho, só a sessão.


ATUALIZAÇÃO v1.16.0+ (INDEXEDDB & RESTAURAÇÃO POR TEXTO):
- Escudos e imagens personalizadas são armazenados no IndexedDB nativo do navegador, eliminando o limite de 5 MB do localStorage.
- Caixa de texto direta para restauração de backups (.json): permite colar o código diretamente no app caso o seletor de arquivos apresente limitações no aparelho. Ela continua disponível em Configurações > Backup dos dados.






