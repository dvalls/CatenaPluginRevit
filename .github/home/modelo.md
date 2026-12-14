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
  O Catena Build dentro do Revit.<br />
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
   **Projeto**, conecte o arquivo ao projeto.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="imagens/aba-catena-escura.png" />
  <img src="imagens/aba-catena.png" alt="A aba Catena no Revit, com os painéis Catena e Geral" />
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

### Do seu jeito

- <img src="imagens/icones/configuracoes.svg" width="18" /> **Config.**
  guarda as preferências do plugin: tema claro, escuro ou o mesmo do Revit, e
  idioma (português por padrão, inglês se preferir).
- <img src="imagens/icones/sobre.svg" width="18" /> **Sobre** mostra a versão
  instalada e avisa quando há uma nova.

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

Catena plugin Revit brings Catena Build into Revit 2021 to 2027. Download the latest `.msi` above, close Revit
and run it; Windows may ask for administrator permission, and SmartScreen may
ask for *More info*, then *Run anyway*, since the installer is not signed yet.
The interface is Portuguese by default; English can be chosen in **Config.**

</details>

---

<sub>O código-fonte do plugin não fica neste repositório; aqui estão só os
instaladores. A imagem da aba é um desenho com os ícones reais do plugin. O
Catena plugin Revit faz parte do <a href="https://catena.build">Catena</a>.</sub>
