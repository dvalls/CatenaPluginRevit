<!--
  Modelo da página inicial deste repositório. O workflow readme-versao.yml
  monta o README.md a partir dele a cada release (e uma vez por dia): não edite
  o README.md à mão, ele é sobrescrito. As marcas entre chaves duplas viram a
  versão e os links do último release com .msi.
-->
<p align="center">
  <img src="imagens/logo.png" width="88" alt="" />
</p>

<h1 align="center">Catena plugin Revit</h1>

<p align="center">
  As ferramentas de estrutura e MEP da equipe e o Catena Build dentro do Revit.<br />
  Envie modelos, acompanhe apontamentos e clashes e publique folhas sem sair do projeto.
</p>

<p align="center">
  <b>Versão {{VERSAO}}</b> · {{DATA}} · Revit 2021 a 2027
</p>

<p align="center">
  <a href="{{MSI_URL}}"><b>⬇️ Baixar {{MSI_NOME}}</b></a> ({{MSI_TAMANHO}})
</p>

## Baixar

| Sistema | Instalador | Tamanho | Revit |
| --- | --- | --- | --- |
| Windows 10 e 11 | [**{{MSI_NOME}}**]({{MSI_URL}}) | {{MSI_TAMANHO}} | 2021, 2022, 2023, 2024, 2025, 2026 e 2027 |

Quem já tem o plugin instalado não precisa voltar aqui: quando sai uma versão
nova, o botão **Sobre** da aba Catena avisa e atualiza com um clique.
Notas e arquivos desta versão: [página do release]({{RELEASE_URL}}).

## Como funciona

1. Feche o Revit e rode o `.msi`. As versões do Revit que estão na máquina já
   vêm marcadas.
2. Abra o Revit. A aba **Catena** é a primeira da faixa de opções.
3. Clique em **Entrar** e use o seu e-mail e senha do Catena. Depois, em
   **Projeto**, conecte o arquivo ao projeto. A aba passa a mostrar as
   ferramentas das suas disciplinas.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="imagens/aba-catena-escura.png" />
  <img src="imagens/aba-catena.png" alt="A aba Catena no Revit, com os painéis Catena, Estrutura, MEP e Geral" />
</picture>

## Recursos

### Catena

O projeto do Catena Build ligado ao arquivo do Revit. Os botões de trabalho
acendem quando o arquivo tem um projeto conectado.

| | Botão | O que faz |
| :-: | --- | --- |
| <img src="imagens/icones/catena.png" width="28" /> | **Projeto** | Projeto Catena deste arquivo: nomenclatura, atividades e cronograma |
| <img src="imagens/icones/links.svg" width="28" /> | **Links** | Confere, baixa e carrega os modelos das outras disciplinas |
| <img src="imagens/icones/apontamentos.svg" width="28" /> | **Apontamentos** | Apontamentos (BCF) do projeto, com a contagem dos abertos no botão |
| <img src="imagens/icones/clashes.svg" width="28" /> | **Clashes** | Interferências do projeto, para conferir no modelo |
| <img src="imagens/icones/publicar_folhas.svg" width="28" /> | **Publicar folhas** | Exporta as folhas escolhidas em PDF e DWG, com o nome montado campo a campo (Revit 2022+) |
| <img src="imagens/icones/enviar_modelo.svg" width="28" /> | **Enviar modelo** | Exporta o IFC e envia a versão para a disciplina no Catena, já conferindo a nomenclatura |
| <img src="imagens/icones/rotulo.svg" width="28" /> | **Rótulo** | Escreve um rótulo composto na planta e atualiza quando o parâmetro muda |
| <img src="imagens/icones/anotar.svg" width="28" /> | **Anotar** | Tira um print da vista ativa e abre o editor de anotação do Catena |

### Estrutura

| | Botão | O que faz |
| :-: | --- | --- |
| <img src="imagens/icones/cotagem.svg" width="28" /> | **Cotagem automática** | Cota entre dois pontos |
| <img src="imagens/icones/renumerar.svg" width="28" /> | **Renumerar** | Renumera pilares, vigas, lajes, fundações ou estacas na ordem de leitura da planta |
| <img src="imagens/icones/niveis.png" width="28" /> | **Níveis forma** | Colore os níveis da planta de forma; **Ao vivo** mantém as cores enquanto você modela |
| <img src="imagens/icones/cargas.png" width="28" /> | **Cargas forma** | Colore as cargas da planta de forma, também com **Ao vivo** |
| <img src="imagens/icones/corte_esquematico.svg" width="28" /> | **Corte esquemático** | Gera o corte esquemático de níveis a partir da vista de corte |
| <img src="imagens/icones/bonecos.png" width="28" /> | **Criar bonecos** | Na folha, cria os cortes com os bonecos das vigas e os posiciona sobre a planta |
| <img src="imagens/icones/locacao_estaca.svg" width="28" /> | **Locação de estaca** | Colore as estacas por tipo e loca cada uma entre os eixos |
| <img src="imagens/icones/locacao_fundacao.svg" width="28" /> | **Locação de fundação** | Etiqueta pilares e blocos e loca o centro de cada bloco |

### MEP

| | Botão | O que faz |
| :-: | --- | --- |
| <img src="imagens/icones/criar_furos.svg" width="28" /> | **Criar furos** | Cria os furos onde as instalações cruzam vigas e lajes |
| <img src="imagens/icones/cotar_furos.svg" width="28" /> | **Cotar furos** | Cota o centro de cada furo até a borda mais perto e etiqueta a família |
| <img src="imagens/icones/agrupar_selecao.svg" width="28" /> | **Agrupar** | Junta os furos selecionados ou os visíveis na vista |
| <img src="imagens/icones/validar_furos.svg" width="28" /> | **Validar furos** | Lista os furos fora das tolerâncias da viga e da laje, para aprovar, revisar ou apagar |
| <img src="imagens/icones/cotar_caixas.svg" width="28" /> | **Cotar caixas** | Cota as caixas e descidas de eletroduto na estrutura |

### Do seu jeito

- **Ferramentas por disciplina.** Com o projeto conectado, cada pessoa vê só
  os painéis das disciplinas em que está no Catena. Arquitetura e coordenação
  veem tudo; em **Config.** dá para mostrar todas as ferramentas.
- <img src="imagens/icones/configuracoes.svg" width="18" /> **Config.**
  guarda estilos de texto, estilo de cota, escalas e cores de todos os
  comandos, pelo nome (valem em qualquer arquivo).
- Tema claro, escuro ou o mesmo do Revit. Português por padrão, inglês se
  preferir.

## Instalação

- **Windows 10 ou 11**, com Revit 2021 a 2027. Feche o Revit antes de
  instalar: ele trava a DLL do plugin enquanto está aberto.
- O instalador mostra as sete versões do Revit. As encontradas na máquina já
  vêm marcadas; marque à mão alguma que ele não achou. Numa atualização, ficam
  marcadas as mesmas da instalação anterior.
- O plugin vale para todos os usuários do computador, por isso o Windows pode
  pedir permissão de administrador.
- O instalador ainda não tem assinatura de código. Se aparecer "O Windows
  protegeu o computador", clique em **Mais informações** e depois em
  **Executar assim mesmo**.
- Para desinstalar: **Configurações › Aplicativos**, item *Catena plugin
  Revit*.

## Versões anteriores

{{VERSOES_ANTERIORES}}

<details>
<summary>In English</summary>

Catena plugin Revit brings the team's structure and MEP tools and Catena
Build into Revit 2021 to 2027. Download the latest `.msi` above, close Revit
and run it; Windows may ask for administrator permission, and SmartScreen may
ask for *More info*, then *Run anyway*, since the installer is not signed yet.
The interface is Portuguese by default; English can be chosen in **Config.**

</details>

---

<sub>O código-fonte do plugin não fica neste repositório; aqui estão só os
instaladores. A imagem da aba é um desenho com os ícones reais do plugin. O
Catena plugin Revit faz parte do <a href="https://catena.build">Catena</a>.</sub>
