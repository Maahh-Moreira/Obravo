# Obravo Web 9.1 — Cloud (prévia técnica)

Versão baseada no Obravo 9.0. Não usa npm, Expo, APK ou servidor próprio. Publique **todos** os arquivos da pasta na mesma raiz do GitHub Pages. Antes de atualizar, exporte um backup no Obravo 9.0.

## Testar sem Firebase
Abra `index.html` e escolha o modo local. Ele utiliza os mesmos dados locais do 9.0 se a origem do navegador for a mesma. Não utilize dados reais em testes. O modo local não é sincronizado.

## Configurar Firebase Web
1. Abra https://console.firebase.google.com/project/obravo-e9018/settings/general e, em Seus apps, adicione um aplicativo Web (`</>`), chamado Obravo Web. Não é necessário habilitar Firebase Hosting.
2. A configuração Web fornecida já está no arquivo `firebase-config.js`. Não é necessário editá-lo.
3. Em Authentication, mantenha E-mail/senha ativado e crie um usuário de teste. Em Settings / Authorized domains, adicione o domínio do GitHub Pages (apenas o hostname, sem caminho) se necessário.
4. Em Firestore / Regras, confira e publique o conteúdo de `firestore.rules`. Se o projeto tiver outras aplicações, revise as regras existentes antes de substituí-las. As regras preservam os caminhos previstos pela antiga versão Android, e os novos caminhos são exclusivos do UID.
5. Publique todos os arquivos no GitHub Pages via HTTPS e entre com a conta de teste. Não é necessário criar coleções manualmente.
6. Para migrar dados antigos, exporte um backup no modo local, entre na conta e importe o arquivo pelas configurações. Isso substitui os dados da conta: faça backup antes e use somente se for a migração pretendida.

## Sincronização
O aplicativo guarda os dados localmente por UID, incluindo rascunhos, e envia um snapshot dividido em partes ao Firestore após alterações. Usa transação com revisão para detectar concorrência. Se outra sessão salvar antes, não sobrescreve automaticamente: exporte os dados locais, atualize da nuvem e concilie manualmente. Não é uma sincronização granular por registro. Evite trabalhar simultaneamente em várias abas com a mesma conta. Não há garantia de disponibilidade absoluta. Há limites de cota e do armazenamento do navegador; fotos podem consumir espaço rapidamente. Não há armazenamento independente de fotos nem backup histórico remoto.

## PWA
Em HTTPS, o manifesto e o service worker permitem instalação em navegadores compatíveis e cache dos arquivos locais. Android: menu do Chrome > Instalar aplicativo ou Adicionar à tela inicial. iOS: Safari > Compartilhar > Adicionar à Tela de Início. O login e o primeiro acesso à nuvem exigem conexão. A retomada offline da sessão depende do navegador e do SDK; não está garantida. O cache não inclui o SDK Firebase remoto.

## Validação antes da entrega
- Login, recuperação de senha e isolamento entre dois usuários.
- Cadastro de teste e sincronização em outro aparelho.
- Desconectar internet após login, alterar dados, reconectar e confirmar sincronização.
- Conflito entre aparelhos: verificar que não há sobrescrita silenciosa.
- Exportação/importação de backup, PDF, WhatsApp e instalação da PWA.
- Conferir cotas do plano Spark. Não ative Storage ou Blaze sem necessidade.

A configuração Web está incluída. Integração real, confirmação das regras publicadas e testes de autenticação ainda pendentes. Não entregue como versão de produção antes dos testes.
