## O que são Design Patterns?
Design Partterns são estratégias revolucionárias de desenvolvimento que formam desagios complexos em soluções elegantes, permitindo que desenvolvedores criem sistemas robustos, escaláveis e intuitivos.

## Características 
* **Resolução de problemas comuns** - Padrões pré-definidos para enfrentar desafios recorrentes no desenvolvimento de software.
* **Reutilização de código** - Facilita a criação de componentes que podem ser aplicados em diferentes contextos e projetos.
* **Comunicação Técnica Padronizada** - Simplifica o entendimento entre desenvolvedores através de uma linguagem técnica compartilhada.

## Níveis de Design Software
* Nível Estratégico - arquitetura de software e princípios SOLID
* Tático - Implementações concretas e soluções específicas para construção de software

- Os níveis estratégico e tático são complementares: as arquiteturas e princípios SOLID definem uma visão de mais alto nível, entquanto os Design Partterns fornecem os detalhes de mais baixo nível para implementar essa visão.

## Categoria dos Design Patterns
* **Padrões Criacionais** - Estratégias para a criação de objetos de forma flexível.
* **Padrões Estruturais** - Organização de classes e objetos para formar sistemas mais modulares.
* **Padrões Comportamentais** - Definição de interação entre objetos e distribuição de responsabilidades.

## Padrões Populares
* Singleton - Garante que apenas uma instância de uma classe seja criada, útil para gerenciar recursos compartilhados, como conexões de banco de dados e configurações de aplicações.
* Builder - Separa a construção de um objeto complexo de sua representação, permitindo criar diferentes representações do mesmo objeto.
* Observer - Permite que objetos dependentes sejam notificados de mudanças em um objeto específico, útil para sistemas de notificação e eventos.
* Factory Method - Define um método para criar objetos, permitindo a criação de diferentes tipos de objetos a partir de uma única interface. Útil para sistemas que precisam criar diferentes tipos de objetos de forma flexível.
* Adapter - Adapta a interface de uma classe para outra, facilitando a intergração de classes com interfaces incompatíveis.
* Strategy - Define uma família de algoritmos, encapsula cada um deles e os torna intercambiáveis. Útil para sistemas que precisam de diferentes algoritmos para realizar a mesma tarefa.

## Devemos usar Design Patterns para tudo ?
* **Identificar o problema** - Anter de aplicar qualquer design pattern, analise cuidadosamente o problema de design de software. Busque padrões recorrentes de complexidade, acoplamento inadequado ou dificuldade de extensão no código.
* **Critérios de Seleção** -  Considere três aspectos fundamentais: A frequência do problema no sistema; A complexidade de solução atual; O potencial de reuso e manutenção.
* **Evitar "Paternite"** - O termo "Paternite" é um neologismo que descreve o hábito de aplicar design patterns de forma excessiva ou inadequada, mesmo em problemas simples que não necessitam de padrões complexos. É uma crítica ao uso indiscriminado de padrões de projeto, que pode levar a um código mais complexo, difícil de entender e manter.

## Padrões de Design: Categorias Completas
* **Criacionais**
    * **Singleton** - Garante que apenas uma instância de uma classe seja criada
    * **Builder** - Separa a construção de um objeto complexo de sua representação
    * **Factory Method** - Define um método para criar objetos
    * **Prototype** - Cria objetos a partir de um protótipo
    * **Abstract Factory** - Cria famílias de objetos relacionados

* **Estruturais**
    * **Adapter** - Adapta a interface de uma classe para outra
    * **Proxy** - Fornece um substituto para outra classe
    * **Decorator** - Adiciona comportamento a um objeto
    * **Composite** - Composição de objetos
    * **Facade** - Interface simplificada para um subsistema
    * **Bridge** - Separa abstração e implementação
    * **Flyweight** - Reutilização de objetos

* **Comportamentais**
    * **Observer** - Permite que objetos dependentes sejam notificados de mudanças em um objeto específico
    * **Command** - Encapsula uma requisição como um objeto, permitindo parametrizar clientes com diferentes requisições, enfileirar ou registrar requisições e suportar operações que podem ser desfeitas.
    * **Strategy** - Define uma família de algoritmos, encapsula cada um deles e os torna intercambiáveis. Útil para sistemas que precisam de diferentes algoritmos para realizar a mesma tarefa.
    * **Chain of Responsibility** - Encaminha uma requisição ao longo de um cadeia de manipuladores.
    * **State** - Permite que um objeto altere seu comportamento quando seu estado interno muda. O objeto parecerá mudar de classe.
    * **Iterator** - Fornece uma forma de acessar os elementos de uma coleção sequencialmente sem expor sua representação subjacente.
    * **Visitor** - Permite definir uma nova operação em uma hierarquia de classes sem alterar as classes.
    * **Template Method** - Define o esqueleto de um algoritmo em uma operação, adiando alguns passos para subclasses. Template Method permite que subclasses redefinam certos passos de um algoritmo sem alterar a estrutura do algoritmo.
    * **Mediator** - Define um objeto que encapsula como um conjunto de objetos interage. Mediator promove acoplamento fraco ao evitar que objetos se refiram uns aos outros explicitamente, e permite variar suas interações independentemente.
    * **Memento** - Captura e externaliza o estado interno de um objeto de modo que o objeto possa ser restaurado posteriormente.
    * **Interpreter** - Define uma representação para gramática de uma linguagem e um interpretador para processá-la. 


      