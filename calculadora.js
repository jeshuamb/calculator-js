import {borrarTodo, borrar, calcular} from './funciones.js'

const botones = document.querySelector('.botones');
const boton_borrar = document.querySelector('#delete');
const boton_borrar_todo = document.querySelector('#clear');
const boton_igualdad = document.querySelector('#igual');
const resultado_actual = document.querySelector('.operacion-actual');
let contador_punto = 0;
let contador_operador = 0;
let operacion_terminada = false;


botones.addEventListener('click', (evento) => { 
    if (evento.target.classList.contains('btn') && evento.target.classList.contains('btn-numero')){
        const numero = evento.target.textContent
        if (resultado_actual.textContent === 'ERROR'){
            resultado_actual.textContent = numero
            operacion_terminada = false
            console.log(`Operación terminada: ${operacion_terminada}`)
            if (numero === '.'){
                contador_punto = 1
                console.log(`Contador de puntos: ${contador_punto}`)
            } else {
                contador_punto = 0
                console.log(`Contador de puntos: ${contador_punto}`)
            }
        }
        else if (operacion_terminada === true && !isNaN(resultado_actual.textContent.slice(-1))){
            operacion_terminada = false
            contador_operador = 0
            //contador_punto = 0
            if (numero === '.'){
                resultado_actual.textContent = '0.'
                contador_punto = 1
                console.log(`Contador de puntos: ${contador_punto}`)
            } else {
                resultado_actual.textContent = numero
                contador_punto = 0
                console.log(`Contador de puntos: ${contador_punto}`)
            }

            //resultado_actual.textContent = ''
            //resultado_actual.textContent += numero
            //console.log(`Contador de puntos: ${contador_punto}`)
            //console.log(`Operación terminada: ${operacion_terminada}`)
        }
        else if ((resultado_actual.textContent === '0' || /[÷×+\-]0$/.test(resultado_actual.textContent)) && numero === '0'){
            return
        } 
        else if (numero === '.'){
            if (contador_punto < 1){
                resultado_actual.textContent += numero
                contador_punto++
                contador_operador = 0
                console.log(`Contador de puntos: ${contador_punto}`)
                console.log(`Contador de operadores: ${contador_operador}`)
            }
        } 
        else {
            if (resultado_actual.textContent === '0'){
                resultado_actual.textContent = ''
                resultado_actual.textContent += numero
            }
            else if (/[÷×+\-]0$/.test(resultado_actual.textContent)){
                resultado_actual.textContent = resultado_actual.textContent.slice(0, -1) + numero
                contador_operador = 0
                console.log(`Contador de operadores: ${contador_operador}`)
            } else {
                contador_operador = 0
                resultado_actual.textContent += numero
                console.log(`Contador de operadores: ${contador_operador}`)
            }
        }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
    } 
    else if (evento.target.classList.contains('btn') && evento.target.classList.contains('btn-operador')){
        const operador = evento.target.textContent
        if (resultado_actual.textContent === 'ERROR'){
            resultado_actual.textContent = `0${operador}`
            contador_punto = 0
            operacion_terminada = false
            console.log(`Contador de puntos: ${contador_punto}`)
            console.log(`Operación terminada: ${operacion_terminada}`)  
        }
        else if ((resultado_actual.textContent.slice(-1) === '×' || resultado_actual.textContent.slice(-1) === '÷') && operador === '-'){
            contador_operador++
            console.log(`Contador de operadores: ${contador_operador}`)
            resultado_actual.textContent = resultado_actual.textContent + operador     
        }
        else if (resultado_actual.textContent.slice(-1) === '.'){
            resultado_actual.textContent += operador
            contador_punto = 0
            console.log(`Contador de puntos: ${contador_punto}`)
        }
        else if (isNaN(resultado_actual.textContent.slice(-1))){
            if (contador_operador < 1 && resultado_actual.textContent.length > 1 && !/[eE]/.test(resultado_actual.textContent.slice(-2, -1)) && !/[eE]/.test(resultado_actual.textContent.slice(-1))){
                resultado_actual.textContent = resultado_actual.textContent.slice(0, -1) + operador
            } else {resultado_actual.textContent = resultado_actual.textContent} 
        } 
        else {
            contador_punto = 0
            operacion_terminada = false
            console.log(`Contador de puntos: ${contador_punto}`)
            console.log(`Operación terminada: ${operacion_terminada}`)
            resultado_actual.textContent += operador 
        }

    }
    if (evento.target.classList.contains('btn-numero') || evento.target.classList.contains('btn-operador')){
            resultado_actual.scrollLeft = resultado_actual.scrollWidth
    }
}) 

boton_igualdad.addEventListener('click', () => {
    
    if (/[÷×+\-]$/.test(resultado_actual.textContent)){
        return
    }
    try {
        resultado_actual.textContent = calcular(resultado_actual)
    } catch(error) {
        resultado_actual.textContent = 'ERROR'

    }
    // resultado_actual.textContent = calcular(resultado_actual)
    
    if (resultado_actual.textContent === 'Infinity' || resultado_actual.textContent === '-Infinity' || resultado_actual.textContent === 'NaN' ){
        resultado_actual.textContent = 'ERROR'
    }
    
    contador_operador = 0
    operacion_terminada = true
    contador_punto = (resultado_actual.textContent !== 'ERROR' && (resultado_actual.textContent.includes('.') || /[eE]/.test(resultado_actual.textContent))) ? 1 : 0
    resultado_actual.scrollLeft = 0
    console.log(resultado_actual.textContent)
    console.log(`Contador de operadores: ${contador_operador}`)
    console.log(`Contador de puntos: ${contador_punto}`)
    console.log(`Operación terminada: ${operacion_terminada}`)  
})

boton_borrar_todo.addEventListener('click', () =>{
    resultado_actual.textContent = borrarTodo(resultado_actual);
    contador_punto = 0
    contador_operador = 0
    operacion_terminada = false
    console.log(`Contador de puntos: ${contador_punto}`)
    console.log(`Contador de operadores: ${contador_operador}`)
    console.log(`Operación terminada: ${operacion_terminada}`)
})

boton_borrar.addEventListener('click', () => {
    
    if (resultado_actual.textContent === '0'){
        resultado_actual.textContent = 0  
    }  
    else if (operacion_terminada === true){
        return
    }
    else if (resultado_actual.textContent !== '0'){
        const ultimoNumero = resultado_actual.textContent.split(/(?<![eE])[÷×+\-]/).filter(Boolean).at(-1) || ''
        contador_operador = 0
        console.log(`Contador de operadores: ${contador_operador}`)

        if ((resultado_actual.textContent.slice(-3, -1) === '×-' || resultado_actual.textContent.slice(-3, -1) === '÷-') && resultado_actual.textContent.slice(-1) === '.'){
            contador_operador = 1
            contador_punto = 0
            console.log(`Contador de operadores: ${contador_operador}`)
            console.log(`Contador de puntos: ${contador_punto}`)
        }
        else if ((resultado_actual.textContent.slice(-3, -1) === '×-' || resultado_actual.textContent.slice(-3, -1) === '÷-')){
            contador_operador = 1
            console.log(`Contador de operadores: ${contador_operador}`)
        } 
        else if (resultado_actual.textContent.slice(-1) === '.'){
            contador_punto = 0
            console.log(`Contador de puntos: ${contador_punto}`)
        }
        else if (/[eE]/.test(resultado_actual.textContent.slice(-1)) && !ultimoNumero.includes('.')){
            contador_punto = 0
            console.log(`Contador de puntos: ${contador_punto}`)
        }
        else if (/[\d.]/.test(resultado_actual.textContent.slice(-2, -1)) &&
            isNaN(resultado_actual.textContent.slice(-1)) &&
            (ultimoNumero.includes('.') || /[eE]/.test(ultimoNumero))){
                contador_punto = 1
                console.log(`Contador de puntos: ${contador_punto}`)
        }

        resultado_actual.textContent = borrar(resultado_actual)
        resultado_actual.scrollLeft = resultado_actual.scrollWidth
        //contador_operador = 0
    }  
})