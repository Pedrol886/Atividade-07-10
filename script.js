function calcularPedagio() {
    // Captura os valores do formulário
    const placa = document.getElementById("input_Placa").value;
    const horaA = document.getElementById("input_hora_A").value;
    const horaB = document.getElementById("input_hora_B").value;
    const velocidade = parseFloat(document.getElementById("input_velocidade").value);

    // Verifica se todos os campos estão preenchidos
    if (!placa || !horaA || !horaB || isNaN(velocidade)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    // Converte os horários em minutos para facilitar o cálculo
    const [hA, mA] = horaA.split(":").map(Number);
    const [hB, mB] = horaB.split(":").map(Number);

    const minutosA = hA * 60 + mA;
    const minutosB = hB * 60 + mB;

    // Calcula a diferença em minutos
    let duracaoMinutos = minutosB - minutosA;

    // Caso o horário B seja no dia seguinte
    if (duracaoMinutos < 0) {
        duracaoMinutos += 24 * 60;
    }

    // Converte para horas e minutos
    const horas = Math.floor(duracaoMinutos / 60);
    const minutos = duracaoMinutos % 60;

    // Exibe o resultado
    alert(`Placa: ${placa}\nVelocidade média: ${velocidade} km/h\nTempo entre A e B: ${horas}h ${minutos}min`);
}
