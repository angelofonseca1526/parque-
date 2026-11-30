import { readFileSync } from 'node:fs';

const dadosParque = JSON.parse(
    readFileSync(new URL('./rules.json', import.meta.url), 'utf8')
);

function verificarEntrada(dadosPessoaJSON, brinquedoEscolhido) {
    const pessoa = JSON.parse(dadosPessoaJSON);
    const parque = dadosParque.Parque;
    const brinquedos = parque[0].Brinquedos;
    const restricoes = parque[1].Restricoes;

    let brinquedoEncontrado = null;

    for (const brinquedo of brinquedos) {
        if (brinquedo.nome.toLowerCase() === brinquedoEscolhido.trim().toLowerCase()) {
            brinquedoEncontrado = brinquedo;
            break;
        }
    }

    if (brinquedoEncontrado === null) {
        return {
            autorizado: false,
            mensagem: 'Erro: brinquedo não encontrado!'
        };
    }

    for (const nomeRegra of brinquedoEncontrado.regras) {
        const regra = restricoes.find(function (item) {
            return item.nome === nomeRegra;
        });

        const valorPessoa = nomeRegra === 'Idade' ? pessoa.idade : pessoa.altura;
        const [variavel, operador, valorRegra] = regra.regra.split(' ');
        const valorExigido = Number(valorRegra);
        let requisitoAtendido = false;

        if (variavel !== 'X' || !Number.isFinite(valorExigido)) {
            return {
                autorizado: false,
                mensagem: 'Erro: regra inválida para o brinquedo.'
            };
        }

        if (operador === '>') {
            requisitoAtendido = valorPessoa > valorExigido;
        } else if (operador === '>=') {
            requisitoAtendido = valorPessoa >= valorExigido;
        } else if (operador === '<') {
            requisitoAtendido = valorPessoa < valorExigido;
        } else if (operador === '<=') {
            requisitoAtendido = valorPessoa <= valorExigido;
        }

        if (!requisitoAtendido) {
            return {
                autorizado: false,
                mensagem: `Entrada negada! Requisito não atendido: ${nomeRegra}.`
            };
        }
    }

    return {
        autorizado: true,
        mensagem: 'Entrada autorizada! Todos os requisitos foram atendidos.'
    };
}

export default verificarEntrada;
