        // --- Selección de Elementos del DOM ---
const gridContainer = document.getElementById('grid-container');
const resetButton = document.getElementById('reset-button');

// Constante para el tamaño total del contenedor (Paso 4)
const CONTAINER_TOTAL_SIZE = 960; // 960px

/**
 * Paso 2: Crear la cuadrícula de divs usando JavaScript.
 * Esta función también maneja el Paso 4 (remover la cuadrícula existente).
 * @param {number} size - El número de cuadrados por lado (ej. 16 para 16x16)
 */
function createGrid(size) {
    // Paso 4: Remover la cuadrícula existente
    // La forma más simple de eliminar todos los 'hijos'
    gridContainer.innerHTML = '';

    // Calculamos el tamaño de cada cuadrado
    // Esto asegura que la nueva cuadrícula ocupe el mismo espacio total (Paso 4)
    const squareSize = CONTAINER_TOTAL_SIZE / size;

    // Calculamos el número total de cuadrados
    const totalSquares = size * size;

    // Creamos los divs en un bucle
    for (let i = 0; i < totalSquares; i++) {
        // 1. Crear el div
        const square = document.createElement('div');
        
        // 2. Añadir la clase para el estilo
        square.classList.add('grid-square');
        
        // 3. Establecer el tamaño (calculado)
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // 4. Paso 3: Configurar el efecto 'hover'
        // Usamos 'mouseover' para que se active cuando el ratón entra
        square.addEventListener('mouseover', () => {
            // Añadimos la clase '.hovered' para cambiar el color
            square.classList.add('hovered');
            // Alternativa (como dice la pista):
            // square.style.backgroundColor = '#333';
        });

        // 5. Añadir el cuadrado al contenedor
        gridContainer.appendChild(square);
    }
}

/**
 * Paso 4: Función para manejar el clic del botón de reinicio
 */
function handleResetClick() {
    // 1. Pedir al usuario el nuevo tamaño (Paso 4 - 'prompt')
    let newSize = prompt("Introduce el número de cuadrados por lado (máx. 100):");

    // 2. Convertir la entrada (que es un string) a un número
    newSize = parseInt(newSize);

    // 3. Validar la entrada
    if (isNaN(newSize) || newSize <= 0) {
        // Si el usuario escribe algo que no es un número,
        // o un número inválido, no hacemos nada.
        alert("Por favor, introduce un número válido mayor que 0.");
        return; 
    }

    // 4. Limitar a 100 (Paso 4 - 'Tip')
    if (newSize > 100) {
        newSize = 100;
        alert("El tamaño se ha limitado a 100 para evitar problemas de rendimiento.");
    }

    // 5. Llamar a la función para crear la nueva cuadrícula
    createGrid(newSize);
}

// --- Event Listeners ---

// Paso 4: Añadir el listener al botón
resetButton.addEventListener('click', handleResetClick);

// --- Carga Inicial ---

// Paso 2: Crear la cuadrícula inicial de 16x16 al cargar la página
createGrid(16);

// Paso 2 (Comprobación "OMG, why isn't..."):
console.log("Script cargado correctamente. Creando cuadrícula 16x16...");