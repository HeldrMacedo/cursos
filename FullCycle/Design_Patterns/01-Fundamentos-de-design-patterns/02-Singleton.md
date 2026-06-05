## Singleton

O padrão Singleton garante que apenas uma instância da classe DatabaseConnection seja criada, garantindo a consistência e o desempenho da conexão com o banco de dados.

ex:
Class DatabaseConnection{
    private static instance: DatabaseConnection | null = null;

    private constructor() {
        // Configuração da conexão com o banco de dados
    }

    public static getInstance(): DatabaseConnection {
        if (DatabaseConnection.instance === null) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }
}

## Vantagens
* **Performance** - Reduz o overhead de inicialização de objetos, melhorando o desempenho do sistema.
* **Consistência** - Garante que apenas uma instância da classe seja criada, evitando inconsistências no sistema.
* **Memória** - Reduz o consumo de memória, pois apenas uma instância da classe é criada.

## Desvantagens
* **Complexidade** - Adiciona complexidade ao sistema, pois requer um gerenciamento cuidadoso da instância.
* **Testabilidade** - Dificulta a testabilidade, pois requer um gerenciamento cuidadoso da instância.
* **Acoplamento** - Acopla o sistema ao padrão Singleton, tornando-o mais difícil de modificar.

## Quando usar
* Quando apenas uma instância da classe é necessária
* Quando a classe é um recurso compartilhado
* Quando a classe é usada em diferentes partes do sistema