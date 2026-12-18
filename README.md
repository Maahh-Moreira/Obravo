# Obravo

**Gestão de obras e orçamentos, da primeira visita à entrega.**

![Versão](https://img.shields.io/badge/versão-9.1.2-Ff6233) ![Plataforma](https://img.shields.io/badge/plataforma-Web%20%7C%20PWA-24272B) ![Status](https://img.shields.io/badge/status-em%20validação-orange)

## Sobre o projeto

O **Obravo** é uma aplicação web de gestão desenvolvida para pedreiros autônomos, prestadores de serviços da construção civil e pequenos empreiteiros. Seu objetivo é simplificar a rotina desses profissionais, reunindo orçamentos, clientes, materiais, obras, compromissos e movimentações financeiras em um único lugar.

O projeto nasceu da necessidade de substituir anotações dispersas, planilhas e propostas feitas manualmente por uma ferramenta prática, organizada e acessível pelo computador ou celular. A interface foi pensada para reduzir a digitação, facilitar o preenchimento de informações e permitir que o profissional dedique mais tempo à execução dos serviços.

## Funcionalidades

| Módulo | Recursos |
| --- | --- |
| Orçamentos | Propostas rápidas e completas, catálogo integrado, custos, preços, revisões, PDF e compartilhamento pelo WhatsApp. |
| Clientes | Cadastro, contatos, endereços e histórico comercial. |
| Catálogo | Materiais e serviços, pesquisa, categorias, custos, preços de venda e seleção de unidades de medida. |
| Obras | Acompanhamento de projetos, tarefas, diário, fotografias, aditivos, entrega e garantia. |
| Agenda | Compromissos, calendário, disponibilidade, cronograma e alertas de conflitos. |
| Financeiro | Despesas, recebimentos, parcelas, recibos e comparação entre custos previstos e realizados. |
| Visitas técnicas | Levantamento de medidas, registro de condições do ambiente e conversão em orçamento. |
| Fornecedores | Cadastro, registro e comparação de preços. |
| Equipe | Controle de ajudantes, diárias e pagamentos vinculados à obra. |
| Compras | Organização dos materiais necessários para a execução dos serviços. |
| Simuladores | Estimativas de materiais, mão de obra e composições de serviços. |
| Documentos | Propostas comerciais, ordens de serviço, relatórios e termos de entrega. |
| Organização | Pesquisa global, notificações internas, histórico de atividades e lixeira. |

## Diferenciais

- **Rascunhos automáticos:** permite interromper o preenchimento e retomar o trabalho posteriormente, sem efetivar alterações antes da confirmação.
- **Preenchimento simplificado:** seletores de unidades de medida, opções predefinidas e pesquisa no catálogo reduzem a necessidade de digitação. Serviços podem ser cobrados por valor fechado.
- **Orçamentos profissionais:** propostas personalizadas com visualização, geração de PDF e opções de compartilhamento.
- **Interface responsiva:** adaptada para diferentes tamanhos de tela, com tema claro e fixo na tela de acesso, temas claro e escuro na área de gestão e navegação dedicada ao celular.
- **Gestão integrada:** conecta informações comerciais, operacionais e financeiras ao longo do ciclo de uma obra.
- **Acesso à nuvem:** autenticação e sincronização por conta, com detecção de conflitos entre dispositivos.
- **PWA:** estrutura para instalação pelo navegador em dispositivos compatíveis.

## Como funciona

1. Cadastre o cliente e registre a visita técnica.
2. Monte um orçamento rápido ou detalhado utilizando os materiais e serviços do catálogo.
3. Gere a proposta em PDF e apresente ao cliente.
4. Após a aprovação, acompanhe a execução da obra, os compromissos e as compras.
5. Registre pagamentos, despesas e custos da equipe.
6. Emita os documentos de entrega e acompanhe o resultado financeiro e a garantia.

## Tecnologias

- **HTML5, CSS3 e JavaScript:** interface e lógica da aplicação.
- **Firebase Authentication:** autenticação por e-mail e senha e recuperação de acesso. A tela de login usa identidade visual clara fixa, com imagem de obra em PNG/WebP transparente e composição responsiva.
- **Cloud Firestore:** persistência e sincronização dos dados por usuário.
- **LocalStorage:** armazenamento local e recuperação de rascunhos.
- **Geração de PDF:** documentos comerciais produzidos no navegador.
- **PWA (Progressive Web App):** manifesto, service worker e instalação em navegadores compatíveis.
- **GitHub Pages:** hospedagem estática, sem necessidade de servidor próprio ou processo de compilação.

## Estrutura do projeto

```text
Obravo/
├── index.html          # Interface principal
├── app.js              # Módulos e regras da aplicação
├── cloud.js            # Autenticação e sincronização
├── cloud.css           # Estilos da área de acesso
├── firebase-config.js  # Configuração pública do Firebase Web
├── firestore.rules     # Regras de acesso ao banco
├── login-obra.webp     # Imagem da tela de login
├── manifest.json       # Configuração da PWA
├── sw.js               # Service worker
├── icon-192.png        # Ícone do aplicativo
├── icon-512.png        # Ícone em alta resolução
└── README.md           # Documentação
```

## Acesso e publicação

A aplicação pode ser publicada em hospedagem estática HTTPS, como o GitHub Pages. Todos os arquivos devem permanecer na mesma pasta. Não é necessário instalar dependências ou executar um servidor de aplicação.

O projeto conta com um modo local para demonstrações com dados fictícios. Para utilizar a nuvem, é necessário configurar o Firebase Web, habilitar a autenticação por e-mail e senha, publicar as regras do Firestore e criar as contas autorizadas. Não há cadastro público nesta versão.

## Estado do desenvolvimento

O Obravo encontra-se em fase de validação para uso comercial. Os principais módulos de gestão estão implementados e a integração com o Firebase está preparada no código. A validação real do login, das regras de acesso, da sincronização entre aparelhos e dos backups deve ser concluída antes de utilizar dados de clientes em produção.

A sincronização atual utiliza snapshots divididos em partes, com detecção de conflitos e conciliação manual. O modo local não sincroniza dados; a retomada offline depende do navegador e não é garantida. Fotografias e registros estão sujeitos aos limites de armazenamento. Recomenda-se exportar backups regularmente.

## Visão do projeto

Tornar a gestão de pequenos negócios da construção civil mais acessível, reduzindo a burocracia e oferecendo ao profissional ferramentas para organizar seu trabalho, acompanhar os custos e apresentar propostas com mais clareza.

---

**Obravo — menos burocracia, mais controle sobre cada obra.**
