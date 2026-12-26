import * as math from 'https://cdn.jsdelivr.net/npm/mathjs@12.2.0/+esm';

export function borrarTodo(resultado_actual){
    resultado_actual.textContent = '0'
    return resultado_actual.textContent
}

export function borrar(resultado_actual){
    if (resultado_actual.textContent.length === 1){
        resultado_actual.textContent = '0'
    } else { resultado_actual.textContent = resultado_actual.textContent.slice(0, -1) }
    
    return resultado_actual.textContent
}

export function calcular(resultado_actual){
    let resultado_actual_formateado = resultado_actual.textContent.replace(/÷/g, '/').replace(/×/g, '*')
    resultado_actual.textContent = math.evaluate(resultado_actual_formateado)
    return resultado_actual.textContent
}