function somaDobroNumerosParesFuncional(numeros){
    return numeros
        .filter(numero => numero % 2 === 0)
        .map(numero => numero * 2)
        .reduce((soma, numero) => soma + numero, 0);
}

function somaDobroNumerosParesProcedural(numeros){
    let soma = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            soma += numeros[i] * 2;
        }
    }

    return soma;
}

export { somaDobroNumerosParesFuncional, somaDobroNumerosParesProcedural };
