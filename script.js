(function() {
    'use strict';

    window.mostrarSeccion = function(idSeccion) {
        const secciones = document.querySelectorAll('.problema');

        secciones.forEach(seccion => {
            seccion.style.display = 'none';
        });

        const seccionActiva = document.getElementById(idSeccion);
        if (seccionActiva) {
            seccionActiva.style.display = 'block';
        }
    };

    document.addEventListener('DOMContentLoaded', function() {
        document.getElementById('btnCalcularCosto').addEventListener('click', problema1CostoEntrada);
        document.getElementById('btnDeterminarCategoria').addEventListener('click', problema2CategoriaEmpleado);
        document.getElementById('btnCalcularPendiente').addEventListener('click', problema3CalcularPendiente);
        document.getElementById('btnDeterminarClima').addEventListener('click', problema4EstadoClima);

        window.mostrarSeccion('problema1');
    });


    // === PROBLEMA 1: COSTO DE ENTRADA AL PARQUE ===

    function calcularCostoEntrada(edad) {
        const edadNum = parseInt(edad);
        let costo = 0;
        let mensaje = '';

        if (isNaN(edadNum) || edadNum <= 0) {
            return 'Por favor, ingrese una edad válida y positiva.';
        }

        if (edadNum > 1 && edadNum < 4) {
            mensaje = 'Entrada gratis. Costo: $0';
            costo = 0;
        } else if (edadNum >= 4 && edadNum <= 8) {
            costo = 2;
        } else if (edadNum >= 9 && edadNum <= 16) {
            costo = 5;
        } else if (edadNum >= 17 && edadNum <= 35) {
            costo = 7;
        } else if (edadNum > 35) {
            costo = 10;
        } else {
            mensaje = 'Entrada gratis. Costo: $0';
            costo = 0;
        }

        if (costo > 0) {
            mensaje = `Costo de la entrada: $${costo}`;
        }

        return mensaje;
    }

    function problema1CostoEntrada() {
        const edad = document.getElementById('edadEntrada').value;
        const resultadoElement = document.getElementById('resultado1');

        const resultado = calcularCostoEntrada(edad);
        resultadoElement.textContent = resultado;
    }

    // === PROBLEMA 2: CATEGORÍA DE EMPLEADO ===

    function determinarCategoria(codigo) {
        const codigoStr = String(codigo).trim();
        if (codigoStr.length !== 3 || isNaN(codigoStr)) {
            return 'Entrada inválida. Debe ser un código de 3 cifras.';
        }

        let digitosPares = 0;
        for (let i = 0; i < codigoStr.length; i++) {
            const digito = parseInt(codigoStr[i]);
            if (digito % 2 === 0) {
                digitosPares++; 
            }
        }

        if (digitosPares === 3) {
            return 'Director General';
        } else if (digitosPares === 2) {
            return 'Directivo';
        } else if (digitosPares === 1) {
            return 'Staff';
        } else {
            return 'Seguridad';
        }
    }

    function problema2CategoriaEmpleado() {
        const codigo = document.getElementById('codigoEmpleado').value;
        const resultadoElement = document.getElementById('resultado2');

        const categoria = determinarCategoria(codigo);

        resultadoElement.textContent = `Categoría: ${categoria}`;
    }

// === PROBLEMA 3: PENDIENTE DE RECTA ===

    function calcularPendiente(x1, y1, x2, y2) {
        const numerador = y2 - y1;
        const denominador = x2 - x1;
        if (denominador === 0) {
            return 'Indefinida (Recta Vertical)';
        }

        const pendiente = numerador / denominador;
        return pendiente.toFixed(4); 
    }

    function problema3CalcularPendiente() {
        let x1 = parseFloat(document.getElementById('x1').value);
        let y1 = parseFloat(document.getElementById('y1').value);
        let x2 = parseFloat(document.getElementById('x2').value);
        let y2 = parseFloat(document.getElementById('y2').value);
        const resultadoElement = document.getElementById('resultado3');
        if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
            resultadoElement.textContent = 'Error: Por favor, ingrese valores numéricos en todas las coordenadas.';
            return;
        }

        const pendiente = calcularPendiente(x1, y1, x2, y2);

        resultadoElement.textContent = pendiente;
    }

// === PROBLEMA 4: ESTADO DEL CLIMA  ===
    function determinarEstadoClima(temperatura, humedad) {
        if (temperatura < 10) {
            return 'Clima frío.';
        } else if (temperatura >= 10 && temperatura <= 25) {
            if (humedad < 60) {
                return 'Clima templado y seco.'; 
            } else if (humedad >= 60 && humedad <= 100) { 
                return 'Clima templado y húmedo.';
            } else {
                return 'Valores fuera de rango, verifica los datos.';
            }
        } else if (temperatura >= 26 && temperatura <= 35) {
            return 'Clima cálido.'; 
        } else if (temperatura > 35) {
            return 'Clima caluroso extremo, mantente hidratado.';
        } else {
            return 'Valores fuera de rango, verifica los datos.';
        }
    }

    function problema4EstadoClima() {
        const temperatura = parseFloat(document.getElementById('temperaturaClima').value);
        const humedad = parseFloat(document.getElementById('humedadClima').value);
        const resultadoElement = document.getElementById('resultado4');
        const estadoClima = determinarEstadoClima(temperatura, humedad);
        resultadoElement.textContent = estadoClima;
    }
})();