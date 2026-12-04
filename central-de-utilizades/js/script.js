function formatarMoeda(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function converterNumero(valorTexto) {
    const textoLimpo = valorTexto.trim();

    if (textoLimpo === "") {
        return NaN;
    }

    return Number(textoLimpo.replace(",", "."));
}

function exibirResultado(caixaElemento, textoElemento, mensagem, tipo) {
    textoElemento.textContent = mensagem;
    caixaElemento.classList.remove("sucesso", "erro");

    if (tipo === "sucesso" || tipo === "erro") {
        caixaElemento.classList.add(tipo);
    }
}


function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let mes = 1; mes <= meses; mes++) {
        saldo += saldo * taxaDecimal;
        saldo += aporteMensal;
    }

    return saldo;
}

function criarDespesa(descricao, valor) {
    return {
        descricao: descricao,
        valor: valor
    };
}

function calcularTotalDespesas(listaDespesas) {
    let total = 0;

    for (let i = 0; i < listaDespesas.length; i++) {
        total += listaDespesas[i].valor;
    }

    return total;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}


function inicializarCalculadoraDescontos() {
    const form = document.getElementById("form-descontos");
    if (!form) {
        return;
    }

    const inputPreco = document.getElementById("preco-original");
    const inputDesconto = document.getElementById("percentual-desconto");
    const caixaResultado = document.getElementById("caixa-resultado-descontos");
    const saida = document.getElementById("resultado-descontos");

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const precoOriginal = converterNumero(inputPreco.value);
        const percentualDesconto = converterNumero(inputDesconto.value);

        if (isNaN(precoOriginal) || precoOriginal <= 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um preço original válido e maior que zero.",
                "erro"
            );
            inputPreco.focus();
            return;
        }

        if (isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um percentual de desconto válido (entre 0% e 100%).",
                "erro"
            );
            inputDesconto.focus();
            return;
        }

        const precoFinal = calcularPrecoComDesconto(precoOriginal, percentualDesconto);
        const valorEconomizado = precoOriginal - precoFinal;

        const resumo =
            "Preço original: " + formatarMoeda(precoOriginal) + "\n" +
            "Percentual de desconto: " + percentualDesconto.toFixed(2).replace(".", ",") + "%\n" +
            "Valor economizado: " + formatarMoeda(valorEconomizado) + "\n" +
            "Preço final: " + formatarMoeda(precoFinal);

        exibirResultado(caixaResultado, saida, resumo, "sucesso");
    });

    form.addEventListener("reset", function () {
        exibirResultado(
            caixaResultado,
            saida,
            "Preencha os campos acima e clique em \"Calcular desconto\".",
            ""
        );
    });
}

function inicializarCalculadoraParcelas() {
    const form = document.getElementById("form-parcelas");
    if (!form) {
        return;
    }

    const inputValor = document.getElementById("valor-compra");
    const inputParcelas = document.getElementById("quantidade-parcelas");
    const caixaResultado = document.getElementById("caixa-resultado-parcelas");
    const saida = document.getElementById("resultado-parcelas");

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const valorTotal = converterNumero(inputValor.value);
        const quantidadeParcelas = converterNumero(inputParcelas.value);

        if (isNaN(valorTotal) || valorTotal <= 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um valor total da compra válido e maior que zero.",
                "erro"
            );
            inputValor.focus();
            return;
        }

        if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || quantidadeParcelas % 1 !== 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Quantidade de parcelas inválida. Informe um número inteiro maior que zero.",
                "erro"
            );
            inputParcelas.focus();
            return;
        }

        const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

        const resumo =
            "Valor total da compra: " + formatarMoeda(valorTotal) + "\n" +
            "Quantidade de parcelas: " + quantidadeParcelas + "x (sem juros)\n" +
            "Valor de cada parcela: " + formatarMoeda(valorParcela);

        exibirResultado(caixaResultado, saida, resumo, "sucesso");
    });

    form.addEventListener("reset", function () {
        exibirResultado(
            caixaResultado,
            saida,
            "Preencha os campos acima e clique em \"Calcular parcelas\".",
            ""
        );
    });
}

function inicializarSimuladorInvestimentos() {
    const form = document.getElementById("form-investimentos");
    if (!form) {
        return;
    }

    const inputInicial = document.getElementById("valor-inicial");
    const inputAporte = document.getElementById("aporte-mensal");
    const inputTaxa = document.getElementById("taxa-mensal");
    const inputMeses = document.getElementById("periodo-meses");
    const caixaResultado = document.getElementById("caixa-resultado-investimentos");
    const saida = document.getElementById("resultado-investimentos");

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const valorInicial = converterNumero(inputInicial.value);
        const aporteMensal = converterNumero(inputAporte.value);
        const taxaMensal = converterNumero(inputTaxa.value);
        const meses = converterNumero(inputMeses.value);

        if (isNaN(valorInicial) || valorInicial < 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um valor inicial válido (igual ou maior que zero).",
                "erro"
            );
            inputInicial.focus();
            return;
        }

        if (isNaN(aporteMensal) || aporteMensal < 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um aporte mensal válido (igual ou maior que zero).",
                "erro"
            );
            inputAporte.focus();
            return;
        }

        if (valorInicial === 0 && aporteMensal === 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um valor inicial ou um aporte mensal maior que zero.",
                "erro"
            );
            inputInicial.focus();
            return;
        }

        if (isNaN(taxaMensal) || taxaMensal < 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe uma taxa de rendimento mensal válida (igual ou maior que zero).",
                "erro"
            );
            inputTaxa.focus();
            return;
        }

        if (isNaN(meses) || meses <= 0 || meses % 1 !== 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Informe um período válido (número inteiro de meses maior que zero).",
                "erro"
            );
            inputMeses.focus();
            return;
        }

        const saldoFinal = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
        const totalInvestido = valorInicial + (aporteMensal * meses);
        const rendimentoObtido = saldoFinal - totalInvestido;

        const resumo =
            "Período: " + meses + " mês(es)\n" +
            "Total investido: " + formatarMoeda(totalInvestido) + "\n" +
            "Rendimento obtido: " + formatarMoeda(rendimentoObtido) + "\n" +
            "Saldo final: " + formatarMoeda(saldoFinal);

        exibirResultado(caixaResultado, saida, resumo, "sucesso");
    });

    form.addEventListener("reset", function () {
        exibirResultado(
            caixaResultado,
            saida,
            "Preencha os campos acima e clique em \"Simular investimento\".",
            ""
        );
    });
}

function inicializarDivisorDespesas() {
    const form = document.getElementById("form-despesas");
    if (!form) {
        return;
    }

    const inputDescricao = document.getElementById("descricao-despesa");
    const inputValor = document.getElementById("valor-despesa");
    const inputPessoas = document.getElementById("quantidade-pessoas");
    const btnLimparLista = document.getElementById("btn-limpar-despesas");
    const mensagemStatus = document.getElementById("mensagem-despesas");
    const textoListaVazia = document.getElementById("lista-despesas-vazia");
    const listaElemento = document.getElementById("lista-despesas");
    const caixaResultado = document.getElementById("caixa-resultado-despesas");
    const saida = document.getElementById("resultado-despesas");

    // Array de objetos { descricao, valor } mantido em memória durante o uso da página
    const despesas = [];

    function mostrarErroCadastro(texto) {
        mensagemStatus.textContent = texto;
        mensagemStatus.className = "mensagem-status erro";
        mensagemStatus.hidden = false;
    }

    function limparErroCadastro() {
        mensagemStatus.textContent = "";
        mensagemStatus.hidden = true;
    }

    function removerDespesa(indice) {
        despesas.splice(indice, 1);
        atualizarInterfaceDespesas();
    }

    function renderizarListaDespesas() {
        listaElemento.innerHTML = "";

        if (despesas.length === 0) {
            textoListaVazia.hidden = false;
            return;
        }

        textoListaVazia.hidden = true;

        for (let i = 0; i < despesas.length; i++) {
            const despesa = despesas[i];

            const item = document.createElement("li");
            item.className = "item-despesa";

            const info = document.createElement("div");
            info.className = "info-despesa";

            const spanDescricao = document.createElement("span");
            spanDescricao.className = "descricao-item";
            spanDescricao.textContent = (i + 1) + ". " + despesa.descricao;

            const spanValor = document.createElement("span");
            spanValor.className = "valor-item";
            spanValor.textContent = formatarMoeda(despesa.valor);

            info.appendChild(spanDescricao);
            info.appendChild(spanValor);

            const botaoRemover = document.createElement("button");
            botaoRemover.type = "button";
            botaoRemover.className = "botao-remover";
            botaoRemover.textContent = "Remover";
            botaoRemover.addEventListener("click", function () {
                removerDespesa(i);
            });

            item.appendChild(info);
            item.appendChild(botaoRemover);
            listaElemento.appendChild(item);
        }
    }

    function atualizarResumoDespesas() {
        const totalDespesas = calcularTotalDespesas(despesas);
        const quantidadePessoas = converterNumero(inputPessoas.value);

        if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || quantidadePessoas % 1 !== 0) {
            exibirResultado(
                caixaResultado,
                saida,
                "Total das despesas: " + formatarMoeda(totalDespesas) + "\n" +
                "Informe uma quantidade válida de pessoas (número inteiro maior que zero).",
                "erro"
            );
            return;
        }

        const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

        const resumo =
            "Despesas cadastradas: " + despesas.length + "\n" +
            "Total das despesas: " + formatarMoeda(totalDespesas) + "\n" +
            "Quantidade de pessoas: " + quantidadePessoas + "\n" +
            "Valor por pessoa: " + formatarMoeda(valorPorPessoa);

        const tipoDestaque = despesas.length > 0 ? "sucesso" : "";
        exibirResultado(caixaResultado, saida, resumo, tipoDestaque);
    }

    function atualizarInterfaceDespesas() {
        renderizarListaDespesas();
        atualizarResumoDespesas();
    }

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const descricao = inputDescricao.value.trim();
        const valor = converterNumero(inputValor.value);

        if (descricao === "") {
            mostrarErroCadastro("Informe uma descrição para a despesa.");
            inputDescricao.focus();
            return;
        }

        if (isNaN(valor) || valor <= 0) {
            mostrarErroCadastro("Informe um valor válido e maior que zero para a despesa.");
            inputValor.focus();
            return;
        }

        limparErroCadastro();

        const novaDespesa = criarDespesa(descricao, valor);
        despesas.push(novaDespesa);

        inputDescricao.value = "";
        inputValor.value = "";
        inputDescricao.focus();

        atualizarInterfaceDespesas();
    });

    inputPessoas.addEventListener("input", function () {
        atualizarResumoDespesas();
    });

    btnLimparLista.addEventListener("click", function () {
        despesas.length = 0;
        limparErroCadastro();
        atualizarInterfaceDespesas();
    });

    atualizarInterfaceDespesas();
}

inicializarCalculadoraDescontos();
inicializarCalculadoraParcelas();
inicializarSimuladorInvestimentos();
inicializarDivisorDespesas();