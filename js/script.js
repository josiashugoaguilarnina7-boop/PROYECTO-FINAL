// ================================
// PODER ADQUISITIVO
// ================================

function calcularPoder(){

    let ingreso =
    Number(document.getElementById("ingreso").value);

    let antes =
    Number(document.getElementById("gastoAntes").value);

    let ahora =
    Number(document.getElementById("gastoAhora").value);

    let resultado =
    document.getElementById("resultadoPoder");

    if(
        ingreso <= 0 ||
        antes <= 0 ||
        ahora <= 0
    ){
        resultado.className = "critico";

        resultado.innerHTML =
        "<h4>⚠ Error</h4>" +
        "<p>Debe completar todos los campos.</p>";

        return;
    }

    let saldoAntes =
    ingreso - antes;

    let saldoAhora =
    ingreso - ahora;

    let aumento =
    ahora - antes;

    let perdida =
    (aumento / antes) * 100;

    let estado = "normal";
    let mensaje = "Situación estable";

    if(perdida >= 20 && perdida < 50){
        estado = "alerta";
        mensaje = "La inflación está afectando el presupuesto.";
    }

    if(perdida >= 50){
        estado = "critico";
        mensaje = "La familia ha perdido gran parte de su capacidad de compra.";
    }

    resultado.className = estado;

    resultado.innerHTML =
    "<h4>📊 Resultado</h4>" +
    "<p><strong>Saldo antes:</strong> Bs " +
    saldoAntes.toFixed(2) + "</p>" +

    "<p><strong>Saldo actual:</strong> Bs " +
    saldoAhora.toFixed(2) + "</p>" +

    "<p><strong>Aumento del gasto:</strong> Bs " +
    aumento.toFixed(2) + "</p>" +

    "<p><strong>Pérdida:</strong> " +
    perdida.toFixed(2) + "%</p>" +

    "<p><strong>Interpretación:</strong> " +
    mensaje + "</p>";
}

// ================================
// COMPRAS FAMILIARES
// ================================

function calcularCompra(){

    let presupuesto =
    Number(document.getElementById("presupuesto").value);

    let precio =
    Number(document.getElementById("precio").value);

    let cantidad =
    Number(document.getElementById("cantidad").value);

    let resultado =
    document.getElementById("resultadoCompra");

    if(
        presupuesto <= 0 ||
        precio <= 0 ||
        cantidad <= 0
    ){
        resultado.className = "critico";

        resultado.innerHTML =
        "<h4>⚠ Error</h4>" +
        "<p>Ingrese todos los datos.</p>";

        return;
    }

    let total =
    precio * cantidad;

    let saldo =
    presupuesto - total;

    if(saldo >= 0){

        resultado.className = "normal";

        resultado.innerHTML =
        "<h4>✅ Compra posible</h4>" +
        "<p>Total compra: Bs " +
        total.toFixed(2) + "</p>" +

        "<p>Saldo restante: Bs " +
        saldo.toFixed(2) + "</p>";

    }
    else{

        resultado.className = "critico";

        resultado.innerHTML =
        "<h4>❌ Presupuesto insuficiente</h4>" +

        "<p>Total compra: Bs " +
        total.toFixed(2) + "</p>" +

        "<p>Faltan Bs " +
        Math.abs(saldo).toFixed(2) +
        "</p>";
    }
}

// ================================
// AUMENTO DE PRECIOS
// ================================

function calcularInflacion(){

    let anterior =
    Number(document.getElementById("precioAnterior").value);

    let actual =
    Number(document.getElementById("precioActual").value);

    let resultado =
    document.getElementById("resultadoInflacion");

    if(
        anterior <= 0 ||
        actual <= 0
    ){
        resultado.className = "critico";

        resultado.innerHTML =
        "<h4>⚠ Error</h4>" +
        "<p>Complete todos los datos.</p>";

        return;
    }

    let diferencia =
    actual - anterior;

    let porcentaje =
    ((actual - anterior) / anterior) * 100;

    let estado = "normal";

    if(porcentaje >= 20){
        estado = "alerta";
    }

    if(porcentaje >= 50){
        estado = "critico";
    }

    resultado.className = estado;

    resultado.innerHTML =
    "<h4>📈 Variación de Precio</h4>" +

    "<p>Precio anterior: Bs " +
    anterior.toFixed(2) +
    "</p>" +

    "<p>Precio actual: Bs " +
    actual.toFixed(2) +
    "</p>" +

    "<p>Diferencia: Bs " +
    diferencia.toFixed(2) +
    "</p>" +

    "<p>Aumento: " +
    porcentaje.toFixed(2) +
    "%</p>";
}

// ================================
// TRANSPORTE
// ================================

function calcularTransporte(){

    let normal =
    Number(document.getElementById("distanciaNormal").value);

    let desvio =
    Number(document.getElementById("distanciaDesvio").value);

    let costo =
    Number(document.getElementById("costoKm").value);

    let resultado =
    document.getElementById("resultadoTransporte");

    if(
        normal <= 0 ||
        desvio <= 0 ||
        costo <= 0
    ){
        resultado.className = "critico";

        resultado.innerHTML =
        "<h4>⚠ Error</h4>" +
        "<p>Ingrese todos los datos.</p>";

        return;
    }

    let costoNormal =
    normal * costo;

    let costoDesvio =
    desvio * costo;

    let adicional =
    costoDesvio - costoNormal;

    let estado = "normal";

    if(adicional > 10){
        estado = "alerta";
    }

    if(adicional > 30){
        estado = "critico";
    }

    resultado.className = estado;

    resultado.innerHTML =
    "<h4>🚌 Resultado del Transporte</h4>" +

    "<p>Costo normal: Bs " +
    costoNormal.toFixed(2) +
    "</p>" +

    "<p>Costo con desvío: Bs " +
    costoDesvio.toFixed(2) +
    "</p>" +

    "<p>Gasto adicional: Bs " +
    adicional.toFixed(2) +
    "</p>";
}

// ================================
// MENSAJE DE BIENVENIDA
// ================================

window.onload = function(){

    console.log(
        "Observatorio de Economía Familiar iniciado correctamente."
    );

};