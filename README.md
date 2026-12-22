 <div align="center">

<img src="img-proj/img-proj-calculadora-studio-(0).png" alt="Calculadora Studio — interface principal da calculadora" width="100%">

<br><br>

# 🧮 CALCULADORA STUDIO

**Uma calculadora completa, com ferramentas práticas e uma experiência personalizável direto no navegador.**

HTML5 · CSS3 · JavaScript · PWA

<p>
  <img src="https://img.shields.io/badge/PROJETO-PORTFÓLIO-070B1A?style=for-the-badge" alt="Projeto de portfólio">
  <img src="https://img.shields.io/badge/STACK-HTML%20%7C%20CSS%20%7C%20JS-9B6BFF?style=for-the-badge" alt="HTML, CSS e JavaScript">
  <img src="https://img.shields.io/badge/PWA-INSTALÁVEL-5A0FC8?style=for-the-badge" alt="PWA instalável">
  <img src="https://img.shields.io/badge/STATUS-ONLINE-16A34A?style=for-the-badge" alt="Projeto online">
</p>

<p>
  <a href="https://paulapsox.github.io/calculadora-studio/">
    <img src="https://img.shields.io/badge/▶_EXPLORAR_PROJETO-070B1A?style=for-the-badge&logo=googlechrome&logoColor=38E1FF" alt="Explorar o projeto online">
  </a>
  <a href="https://github.com/paulaPSOx/calculadora-studio">
    <img src="https://img.shields.io/badge/VER_CÓDIGO-FF9F43?style=for-the-badge&logo=github&logoColor=white" alt="Ver código no GitHub">
  </a>
</p>

</div>

---

## ⚡ Em 30 segundos

| | |
| :-- | :-- |
| **O que é** | Uma calculadora multifuncional que reúne operações básicas, funções científicas, ferramentas matemáticas e conversores de unidades. |
| **Objetivo** | Praticar JavaScript, manipulação do DOM, organização modular, lógica matemática, armazenamento local e desenvolvimento responsivo. |
| **Destaque** | Várias ferramentas reunidas em uma única interface, com histórico, memória, personalização visual e suporte offline. |
| **Modos** | Calculadora básica e científica. |
| **Ferramentas** | Desconto, acréscimo, divisão de conta, regra de três, média, margem e juros. |
| **Extras** | Conversor de unidades, histórico de operações, memória e temas personalizáveis. |
| **Stack** | HTML5 · CSS3 · JavaScript puro, sem frameworks. |
| **Online** | [Acessar o Calculadora Studio](https://paulapsox.github.io/calculadora-studio/) |

---

## 🧮 Uma visita ao Calculadora Studio

### 🖥️ Interface e funcionalidades

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="img-proj/img-proj-calculadora-studio-(1).png" alt="Captura de tela 01 do Calculadora Studio" width="100%">
      <p align="center"><strong>01 · Interface</strong><br>Visão da interface da aplicação.</p>
    </td>
    <td width="50%" valign="top">
      <img src="img-proj/img-proj-calculadora-studio-(2).png" alt="Captura de tela 02 do Calculadora Studio" width="100%">
      <p align="center"><strong>02 · Calculadora</strong><br>Captura da área de cálculos.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="img-proj/img-proj-calculadora-studio-(3).png" alt="Captura de tela 03 do Calculadora Studio" width="100%">
      <p align="center"><strong>03 · Ferramentas</strong><br>Captura de uma das áreas de ferramentas.</p>
    </td>
    <td width="50%" valign="top">
      <img src="img-proj/img-proj-calculadora-studio-(4).png" alt="Captura de tela 04 do Calculadora Studio" width="100%">
      <p align="center"><strong>04 · Personalização</strong><br>Captura de uma das opções da aplicação.</p>
    </td>
  </tr>
</table>

> 💡 **Experimente:** alterne entre os modos básico e científico, teste as ferramentas de cálculo, personalize as cores e consulte o histórico de operações.

---

## ✨ Recursos implementados

### ➕ Calculadora básica

- Operações matemáticas fundamentais: adição, subtração, multiplicação e divisão.
- Interface para entrada e visualização dos cálculos.
- Organização das operações com apresentação dos resultados.

### 🔬 Calculadora científica

- Funções trigonométricas.
- Cálculo de raízes e potências.
- Logaritmos.
- Fatoriais.
- Utilização de constantes matemáticas.
- Alternância entre os modos de ângulo DEG e RAD.

### 🧰 Ferramentas de cálculo

- **Desconto:** cálculo de valores com aplicação de descontos percentuais.
- **Acréscimo:** cálculo de valores com adição de percentuais.
- **Divisão de conta:** distribuição de valores entre pessoas.
- **Regra de três:** resolução de proporções.
- **Média:** cálculo da média de valores.
- **Margem:** ferramenta para cálculos de margem.
- **Juros:** cálculo de valores relacionados a juros.

### 🔄 Conversor de unidades

- Conversão de comprimento.
- Conversão de massa.
- Conversão de temperatura.

### 🕘 Histórico e memória

- Histórico das operações realizadas.
- Consulta aos cálculos anteriores.
- Funções de memória:
  - `MC` — limpar memória.
  - `MR` — recuperar valor armazenado.
  - `M+` — adicionar valor à memória.
  - `M-` — subtrair valor da memória.

### 🎨 Personalização e experiência

- Tema claro e tema escuro.
- Cores de destaque: laranja, azul, verde, violeta e rosa.
- Preferências visuais personalizáveis.
- Interface responsiva para diferentes tamanhos de tela.
- Organização dos recursos em menus e painéis.

### 📲 PWA e modo offline

- Aplicação preparada para instalação como PWA.
- Service Worker para gerenciamento de cache.
- Recursos principais disponíveis offline após o carregamento inicial.
- Experiência de uso diretamente pelo navegador.

### 📖 Guia de utilização

- Página de orientação para conhecer os recursos.
- Explicações sobre as funcionalidades da calculadora.
- Apoio para explorar as ferramentas disponíveis.

---

## 🔧 Por dentro do código

O projeto foi organizado em módulos para separar a lógica matemática, o gerenciamento de estado e os elementos visuais da aplicação.

| Decisão técnica | Como funciona |
| :-- | :-- |
| **Separação de responsabilidades** | Os arquivos JavaScript são divididos entre núcleo da aplicação e componentes da interface. |
| **Motor de cálculos** | `engine.js` concentra a lógica responsável pelo processamento das operações matemáticas. |
| **Ferramentas matemáticas** | `tools.js` reúne funções utilizadas pelas ferramentas adicionais. |
| **Gerenciamento de estado** | `state.js` organiza os estados utilizados pela interface. |
| **Interface da calculadora** | `calculator.js`, `display.js` e `keys.js` cuidam da apresentação, do visor e das teclas. |
| **Histórico** | `history.js` organiza a visualização das operações realizadas. |
| **Modos de operação** | `modes.js` controla a alternância entre os recursos da calculadora. |
| **Personalização** | `theme.js` gerencia os temas e as opções visuais. |
| **Painel de ferramentas** | `tools-panel.js` organiza o acesso às ferramentas adicionais. |
| **Menu** | `menu.js` controla os elementos de navegação. |
| **Inicialização** | `app.js` conecta os módulos e inicia a aplicação. |
| **Modo offline** | `service-worker.js` gerencia o cache dos recursos da aplicação. |

### 🎯 Destaque: organização modular

A aplicação utiliza módulos JavaScript para dividir as responsabilidades e facilitar a manutenção.

A lógica matemática fica separada dos elementos visuais, permitindo que os cálculos sejam processados independentemente da forma como os resultados são apresentados na tela.

Essa organização também facilita a evolução do projeto, a identificação de erros e a criação de testes automatizados.

### 🎯 Destaque: ferramentas em uma única aplicação

Além das operações tradicionais, o Calculadora Studio reúne recursos utilizados em situações cotidianas, como cálculos percentuais, divisão de valores, médias, juros e conversões.

A proposta é oferecer diferentes ferramentas matemáticas em uma interface única, sem precisar recorrer a várias aplicações.

---

## 🧱 Tecnologias

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="48" alt="HTML5"><br>
      <strong>HTML5</strong><br>
      <sub>Estrutura semântica e organização dos elementos da aplicação.</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="48" alt="CSS3"><br>
      <strong>CSS3</strong><br>
      <sub>Estilização, temas, componentes visuais e responsividade.</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" alt="JavaScript"><br>
      <strong>JavaScript</strong><br>
      <sub>Lógica matemática, eventos, manipulação do DOM e módulos.</sub>
    </td>
  </tr>
</table>

**APIs e recursos do navegador:** DOM, eventos JavaScript, LocalStorage, Service Worker, Web App Manifest e recursos de PWA.

**Ferramentas de desenvolvimento:** testes automatizados com Node.js e npm.

---

## 🗂️ Estrutura do projeto

```text
calculadora-studio/
├── css/
│   ├── base.css
│   ├── components.css
│   ├── guide.css
│   ├── layout.css
│   └── themes.css
├── js/
│   ├── app.js
│   ├── core/
│   │   ├── engine.js
│   │   └── tools.js
│   └── ui/
│       ├── calculator.js
│       ├── display.js
│       ├── history.js
│       ├── keys.js
│       ├── menu.js
│       ├── modes.js
│       ├── state.js
│       ├── theme.js
│       └── tools-panel.js
├── assets/
├── img-proj/
│   ├── img-proj-calculadora-studio-(0).png
│   ├── img-proj-calculadora-studio-(1).png
│   ├── img-proj-calculadora-studio-(2).png
│   ├── img-proj-calculadora-studio-(3).png
│   └── img-proj-calculadora-studio-(4).png
├── tests/
│   ├── engine.test.js
│   └── project.test.js
├── index.html
├── guia.html
├── manifest.json
├── service-worker.js
├── package.json
└── README.md
```

---

## 🚀 Como executar

### **1. Online**

Acesse a versão publicada pelo GitHub Pages:

[**Abrir o Calculadora Studio**](https://paulapsox.github.io/calculadora-studio/)

### **2. Localmente**

- Baixe o ZIP pelo botão **Code → Download ZIP** do repositório.
- Extraia os arquivos.
- Abra a pasta do projeto no editor de código.
- Inicie um servidor local na pasta do projeto:

```bash
python -m http.server 8000
```

- Acesse no navegador:

```text
http://localhost:8000/
```

### **3. Com Git**

```bash
git clone https://github.com/paulaPSOx/calculadora-studio.git

cd calculadora-studio

python -m http.server 8000
```

Também é possível executar o projeto utilizando a extensão **Live Server** do VS Code.

### **4. Executando os testes**

O projeto possui testes automatizados para verificar o funcionamento do motor de cálculos e aspectos da aplicação.

```bash
npm test
```

---

## 🧪 Testes automatizados

A pasta `tests/` contém os arquivos responsáveis pelos testes do projeto:

| Arquivo | Responsabilidade |
| :-- | :-- |
| `engine.test.js` | Testes relacionados ao motor de cálculos e à lógica matemática. |
| `project.test.js` | Testes relacionados à estrutura e ao funcionamento do projeto. |

Os testes ajudam a identificar problemas e verificar se os recursos principais continuam funcionando após alterações no código.

---

## ♿ Acessibilidade e responsividade

- Interface adaptada para diferentes tamanhos de tela.
- Organização visual dos elementos para facilitar a navegação.
- Componentes e controles separados por funcionalidades.
- Estrutura preparada para utilização em computadores e dispositivos móveis.

---

## 📚 Aprendizados

- Organização de projetos front-end com separação de responsabilidades.
- Desenvolvimento de lógica matemática com JavaScript.
- Criação de funções reutilizáveis.
- Manipulação do DOM e tratamento de eventos.
- Utilização de arrays e objetos.
- Aplicação de condicionais e funções.
- Implementação de expressões matemáticas e precedência de operadores.
- Gerenciamento de informações com armazenamento local.
- Criação de interfaces responsivas com CSS.
- Organização de temas e componentes visuais.
- Utilização de Service Worker e recursos de PWA.
- Criação de testes automatizados para validar funcionalidades.

---

## 🏁 Próximas fases

Possíveis melhorias e expansões para o projeto:

- [ ] Ampliar o conjunto de ferramentas matemáticas.
- [ ] Adicionar novas categorias ao conversor de unidades.
- [ ] Expandir as opções de personalização visual.
- [ ] Aprimorar os recursos de histórico e gerenciamento de operações.
- [ ] Ampliar a cobertura dos testes automatizados.

---

<div align="center">

## 👩‍💻 Desenvolvido por Paula Oliveira

Projeto autoral desenvolvido para estudo e portfólio, reunindo lógica matemática, JavaScript modular, organização de código e desenvolvimento de interfaces interativas.

<p>
  <a href="https://github.com/paulaPSOx">
    <img src="https://img.shields.io/badge/GitHub-paulaPSOx-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub de Paula Oliveira">
  </a>
  <a href="https://www.linkedin.com/in/oliveiraspaula/">
    <img src="https://img.shields.io/badge/LinkedIn-Paula_Oliveira-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn de Paula Oliveira">
  </a>
</p>

**Se curtiu o projeto, deixe uma ⭐ no repositório!** 🧮

</div>
