function CalcularIdade(dataNascimento, dataIngresso) {
    const partesNascimento = dataNascimento.split('/').map(Number);
    const partesIngresso = dataIngresso.split('/').map(Number);

    if (partesNascimento.length !== 3 || partesIngresso.length !== 3) {
        return -1;
    }

    const [diaNascimento, mesNascimento, anoNascimento] = partesNascimento;
    const [diaIngresso, mesIngresso, anoIngresso] = partesIngresso;

    if (
        !Number.isInteger(diaNascimento) || diaNascimento < 1 || diaNascimento > 30 ||
        !Number.isInteger(mesNascimento) || mesNascimento < 1 || mesNascimento > 12 ||
        !Number.isInteger(anoNascimento) || anoNascimento < 1 ||
        !Number.isInteger(diaIngresso) || diaIngresso < 1 || diaIngresso > 30 ||
        !Number.isInteger(mesIngresso) || mesIngresso < 1 || mesIngresso > 12 ||
        !Number.isInteger(anoIngresso) || anoIngresso < 1
    ) {
        return -1;
    }

    if (
        anoIngresso < anoNascimento ||
        (anoIngresso === anoNascimento && mesIngresso < mesNascimento) ||
        (anoIngresso === anoNascimento && mesIngresso === mesNascimento && diaIngresso < diaNascimento)
    ) {
        return -1;
    }

    return anoIngresso - anoNascimento;
}

function VerificarFaixaEtaria(idade) {
    if (idade < 18) return "Criança";
    if (idade <= 25) return "Jovem Adulto";
    if (idade < 65) return "Adulto";

    return "Idoso";
}


function CalcularMetrosParaCentimetros(altura) {
    return altura * 100;
}

export {
    CalcularIdade,
    VerificarFaixaEtaria,
    CalcularMetrosParaCentimetros
};
