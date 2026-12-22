const readline = require("node:readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// =====================================================
// 1. CLASE CARTA
// =====================================================

class Carta {
    constructor(id, nombre, costo, tipo, poder, rareza) {
        this.id = id;
        this.nombre = nombre;
        this.costo = costo;
        this.tipo = tipo;
        this.poder = poder;
        this.rareza = rareza;
    }

    mostrar() {
        console.log(
            `[${this.id}] ${this.nombre} | ${this.tipo} | `+
            'Costo: ${this.costo} | Poder: ${this.poder} | ${this.rareza}`
        );
    }
}

// =====================================================
// 2. CATÁLOGO OFICIAL
// =====================================================

function crearCatalogo() {
    return [
        new Carta(101, "Golpe Rápido", 1, "Ataque", 3, "Común"),
        new Carta(102, "Escudo de Madera", 1, "Defensa", 4, "Común"),
        new Carta(103, "Poción Menor", 1, "Curación", 3, "Común"),
        new Carta(104, "Daga Sombría", 2, "Ataque", 5, "Común"),
        new Carta(105, "Muralla de Hierro", 2, "Defensa", 6, "Común"),
        new Carta(106, "Vendaje Táctico", 2, "Curación", 5, "Común"),
        new Carta(107, "Flecha Ígnea", 3, "Ataque", 7, "Poco Común"),
        new Carta(108, "Barrera Rúnica", 3, "Defensa", 8, "Poco Común"),
        new Carta(109, "Elixir Vital", 3, "Curación", 7, "Poco Común"),
        new Carta(110, "Espada Solar", 4, "Ataque", 9, "Poco Común"),
        new Carta(111, "Bastión de Acero", 4, "Defensa", 10, "Poco Común"),
        new Carta(112, "Lanza Eléctrica", 4, "Ataque", 10, "Rara"),
        new Carta(113, "Bendición Ancestral", 4, "Curación", 9, "Rara"),
        new Carta(114, "Martillo Sísmico", 5, "Ataque", 12, "Rara"),
        new Carta(115, "Égida Titánica", 5, "Defensa", 13, "Rara"),
        new Carta(116, "Tormenta Arcana", 6, "Ataque", 15, "Épica"),
        new Carta(117, "Renacer Fénix", 6, "Curación", 14, "Épica"),
        new Carta(118, "Santuario Blindado", 6, "Defensa", 16, "Épica"),
        new Carta(119, "Meteoro Carmesí", 7, "Ataque", 18, "Legendaria"),
        new Carta(120, "Juicio del Dragón", 8, "Ataque", 22, "Legendaria")
    ];
}

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// =====================================================
// 3. ORDENAMIENTO QUICKSORT
// =====================================================

function quickSort(arreglo, comparar) {
    if (arreglo.length <= 1) {
        return arreglo;
    }

    const pivote = arreglo[arreglo.length - 1];
    const menores = [];
    const mayores = [];

    for (let i = 0; i < arreglo.length - 1; i++) {
        if (comparar(arreglo[i], pivote) <= 0) {
            menores.push(arreglo[i]);
        } else {
            mayores.push(arreglo[i]);
        }
    }

    return [
        ...quickSort(menores, comparar),
        pivote,
        ...quickSort(mayores, comparar)
    ];
}

// =====================================================
// 4. ORDENAMIENTO INSERTIONSORT
// =====================================================

function insertionSort(arreglo) {
    for (let i = 1; i < arreglo.length; i++) {
        const actual = arreglo[i];
        let j = i - 1;

        while (j >= 0 && arreglo[j].id > actual.id) {
            arreglo[j + 1] = arreglo[j];
            j--;
        }

        arreglo[j + 1] = actual;
    }

    return arreglo;
}

// =====================================================
// 5. BÚSQUEDA BINARIA
// =====================================================

function busquedaBinariaID(catalogo, id) {
    let izquierda = 0;
    let derecha = catalogo.length - 1;
    let comparaciones = 0;

    while (izquierda <= derecha) {
        const medio = Math.floor((izquierda + derecha) / 2);
        comparaciones++;

        if (catalogo[medio].id === id) {
            return {
                carta: catalogo[medio],
            };
        }

        if (id < catalogo[medio].id) {
            derecha = medio - 1;
        } else {
            izquierda = medio + 1;
        }
    }

    return { carta: null, comparaciones };
}

function busquedaBinariaNombre(catalogo, nombre) {
    let izquierda = 0;
    let derecha = catalogo.length - 1;
    let comparaciones = 0;

    nombre = normalizar(nombre);

    while (izquierda <= derecha) {
        const medio = Math.floor((izquierda + derecha) / 2);
        comparaciones++;

        const nombreMedio = normalizar(catalogo[medio].nombre);

        if (nombreMedio === nombre) {
            return {
                carta: catalogo[medio],
            };
        }

        if (nombre < nombreMedio) {
            derecha = medio - 1;
        } else {
            izquierda = medio + 1;
        }
    }

    return { carta: null, comparaciones };
}

// =====================================================
// 6. NODO
// =====================================================

class Nodo {
    constructor(dato) {
        this.dato = dato;
        this.siguiente = null;
    }
}

// =====================================================
// 7. COLA PROPIA PARA ROBAR CARTAS
// =====================================================

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.tamano = 0;
    }

    encolar(dato) {
        const nuevo = new Nodo(dato);

        if (this.final === null) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this.tamano++;
    }

    desencolar() {
        if (this.frente === null) {
            return null;
        }

        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;

        if (this.frente === null) {
            this.final = null;
        }

        this.tamano--;
        return dato;
    }

    estaVacia() {
        return this.frente === null;
    }

    obtenerTamano() {
        return this.tamano;
    }
}

// =====================================================
// 8. PILA PROPIA PARA DESCARTAR CARTAS
// =====================================================

class Pila {
    constructor() {
        this.cima = null;
        this.tamano = 0;
    }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cima;
        this.cima = nuevo;
        this.tamano++;
    }

    desapilar() {
        if (this.cima === null) {
            return null;
        }

        const dato = this.cima.dato;
        this.cima = this.cima.siguiente;
        this.tamano--;

        return dato;
    }

    estaVacia() {
        return this.cima === null;
    }
}

// =====================================================
// 9. MEZCLAR MAZO SIN ORDENAMIENTO NATIVO
// =====================================================

function mezclar(arreglo) {
    for (let i = arreglo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        const temporal = arreglo[i];
        arreglo[i] = arreglo[j];
        arreglo[j] = temporal;
    }

    return arreglo;
}

// =====================================================
// 10. JUGADOR
// =====================================================

class Jugador {
    constructor(nombre, catalogo) {
        this.nombre = nombre;
        this.vida = 30;
        this.escudo = 0;
        this.mana = 0;
        this.turno = 0;

        this.mano = [];
        this.robo = new Cola();
        this.descarte = new Pila();

        this.crearMazo(catalogo);
        this.robarHastaCinco();
    }

    crearMazo(catalogo) {
        const idsIniciales = [
            101, 102, 103, 104,
            105, 106, 107, 108,
            109, 110, 111, 112
        ];

        const mazo = [];

        for (let i = 0; i < idsIniciales.length; i++) {
            const resultado = busquedaBinariaID(
                catalogoID,
                idsIniciales[i]
            );

            if (resultado.carta !== null) {
                mazo.push(resultado.Carta);
            }
        }

        mezclar(mazo);

        for (let i = 0; i < mazo.length; i++) {
            this.robo.encolar(mazo[i]);
        }
    }

    robarUna() {
        if (this.robo.estaVacia()) {
            this.reciclarDescarte();
        }

        if (this.robo.estaVacia()) {
            return false;
        }

        this.mano.push(this.robo.desencolar());
        return true;
    }

    robarHastaCinco() {
        while (this.mano.length < 5) {
            if (!this.robarUna()) {
                break;
            }
        }
    }

    reciclarDescarte() {
        if (this.descarte.estaVacia()) {
            return;
        }

        console.log(`${this.nombre}: ¡Reciclando el descarte!`);

        const cartas = [];

        while (!this.descarte.estaVacia()) {
            cartas.push(this.descarte.desapilar());
        }

        mezclar(cartas);

        for (let i = 0; i < cartas.length; i++) {
            this.robo.encolar(cartas[i]);
        }
    }

    comenzarTurno() {
        this.turno++;

        this.mana = Math.min(10, this.turno);

        this.robarHastaCinco();

        console.log("\n================================");
        console.log(`TURNO DE ${this.nombre}`);
        console.log(`Màná disponible: ${this.mana}`);
        console.log(`Vìda: ${this.vida} | Escudo: ${this.escudo}`);
        console.log("================================");
    }

    ordenarMano() {
        insertionSort(this.mano);
    }

    mostrarMano() {
        console.log(`\nMANO DE ${this.nombre}`);

        if (this.mano.length === 0) {
            console.log("No tienes cartas.");
            return;
        }

        for (let i = 0; i < this.mano.length; i++) {
            this.mano[i].mostrar();
        }
    }

    jugarCarta(id, rival) {
        let posicion = -1;

        for (let i = 0; i < this.mano.length; i++) {
            if (this.mano[i].id === id) {
                posicion = i;
                break;
            }
        }

        if (posicion === -1) {
            console.log("No tienes esa carta en tu mano.");
            return false;
        }

        const carta = this.mano[posicion];

        if (carta.costo > this.mana) {
            console.log("No tienes suficiente maná.");
            return false;
        }

        this.mana -= carta.costo;

        console.log(`\n${this.nombre} juega: ${carta.nombre})`;

        if (carta.tipo === "Ataque") {
            console.log(`Ataque de ${carta.poder} puntos!`);

            let dano = carta.poder;

            if (rival.escudo > 0) {
                const absorbido = Math.min(rival.escudo, dano);

                rival.escudo -= absorbido;
                dano -= absorbido;

                console.log(`El escudo absorbe ${absorbido} puntos.`);
            }

            rival.vida -= dano;

            if (rival.vida < 0) {
                rival.vida = 0;
            }

            console.log(`Daño a la vida: ${dano}`);
        }

        else if (carta.tipo === "Defensa") {
            this.escudo += carta.poder;
            console.log(`Escudo aumentado a ${this.escudo}`);
        }

        else if (carta.tipo === "Curación") {
            const vidaAnterior = this.vida;

            this.vida = Math.min(30, this.vida + carta.poder);

            console.log(
                Rècuperaste ${this.vida - vidaAnterior} puntos de vida.
            );
        }

        this.descartarDeMano(posicion);
        this.descarte.apilar(carta);

        console.log(Vìda de ${this.nombre}: ${this.vida})`;
        console.log(Vìda de ${rival.nombre}: ${rival.vida})`;

        return true;
    }

    descartarDeMano(posicion) {
        for (let i = posicion; i < this.mano.length - 1; i++) {
            this.mano[i] = this.mano[i + 1];
        }

        this.mano.length--;
    }
}

// =====================================================
// 11. TIENDA Y CATÁLOGO
// =====================================================

async function tienda(catalogoID, catalogoNombre) {
    let salir = false;

    while (!salir) {
        console.log("\n========== TIENDA ==========");
        console.log("1. Mostrar catálogo");
        console.log("2. Buscar carta por ID");
        console.log("3. Buscar carta por nombre");
        console.log("4. Salir de la tienda");

        const opcion = await rl.question("Selecciona: ");

        switch (opcion) {
            case "1":
                console.log("\nCATÁLOGO OFICIAL:");

                for (let i = 0; i < catalogoID.length; i++) {
                    catalogoID[i].mostrar();
                }
                break;

            case "2": {
                const id = Number(
                    await rl.question("Escribe el ID: ")
                );

                if (!Number.isInteger(id)) {
                    console.log("ID inválido.");
                    break;
                }

                const resultado = busquedaBinariaID(
                    catalogoID,
                );

                console.log(
                    Còmparaciones realizadas: ${resultado.comparaciones}`
                );

                if (resultado.carta !== null) {
                    console.log("¡Carta encontrada!");
                    resultado.carta.mostrar();
                } else {
                    console.log("Carta no encontrada.");
                }

                break;
            }

            case "3": {
                const nombre = await rl.question(
                    "Escribe el nombre exacto: "
                );

                const resultado = busquedaBinariaNombre(
                    catalogoNombre,
                );

                console.log(
                    Còmparaciones realizadas: ${resultado.comparaciones}`
                );

                if (resultado.carta !== null) {
                    console.log("¡Carta encontrada!");
                    resultado.carta.mostrar();
                } else {
                    console.log("Carta no encontrada.");
                }

                break;
            }

            case "4":
                salir = true;
                break;

            default:
                console.log("Opción inválida.");
        }
    }
}

// =====================================================
// 12. TURNO DEL JUGADOR
// =====================================================

async function turnoJugador(jugador, bot, catalogoID, catalogoNombre) {
    jugador.comenzarTurno();

    let terminar = false;

    while (!terminar && jugador.vida > 0 && bot.vida > 0) {
        console.log("\n--------- ACCIONES ---------");
        console.log("1. Jugar carta: jugar ID");
        console.log("2. Mostrar mano: mano");
        console.log("3. Ordenar mano: ordenar");
        console.log("4. Abrir tienda: tienda");
        console.log("5. Terminar turno: fin");

        console.log(`\nManá: ${jugador.mana})`;
        console.log(Tù vida: ${jugador.vida})`;
        console.log(Vìda del bot: ${bot.vida})`;

        const accion = await rl.question("\n¿Qué deseas hacer? ");
        const partes = accion.trim().split(/\s+/);
        const comando = partes[0].toLowerCase();

        switch (comando) {
            case "jugar": {
                const id = Number(partes[1]);

                if (!Number.isInteger(id)) {
                    console.log("Escribe: jugar ID");
                    break;
                }

                jugador.jugarCarta(id, bot);
                break;
            }

            case "mano":
                jugador.mostrarMano();
                break;

            case "ordenar":
                jugador.ordenarMano();
                console.log("Mano ordenada mediante InsertionSort.");
                jugador.mostrarMano();
                break;

            case "tienda":
                await tienda(catalogoID, catalogoNombre);
                break;

            case "fin":
                terminar = true;
                break;

            default:
                console.log("Comando no reconocido.");
        }
    }
}

// =====================================================
// 13. TURNO DEL BOT
// =====================================================

function turnoBot(bot, jugador) {
    bot.comenzarTurno();

    console.log("\nEl bot está pensando...");

    while (bot.mana > 0 && bot.mano.length > 0 &&
           bot.vida > 0 && jugador.vida > 0) {

        let mejorPosicion = -1;
        let mejorPuntuacion = -Infinity;

        for (let i = 0; i < bot.mano.length; i++) {
            const carta = bot.mano[i];

            if (carta.costo > bot.mana) {
                continue;
            }

            let puntuacion = 0;

            if (carta.tipo === "Ataque") {
                puntuacion = 10 + carta.poder;

                if (jugador.escudo === 0 &&
                    carta.poder >= jugador.vida) {
                    puntuacion += 100;
                    }
                }

            else if (carta.tipo === "Curación") {
                const vidaFaltante = 30 - bot.vida;

                if (vidaFaltante > 0) {
                    const curacion = Math.min(
                        carta.poder,
                        vidaFaltante
                );

                puntuacion = 8 + curacion * 2;
            }
        }

            else if (carta.tipo === "Defensa") {
                puntuacion = 5 + carta.poder;

                if (bot.escudo === 0) {
                    puntuacion += 5;
                }
            }

            if (puntuacion > mejorPuntuacion) {
                mejorPuntuacion = puntuacion;
                mejorPosicion = i;
            }
        }

        if (mejorPosicion === -1 || mejorPuntuacion <= 0) {
            break;
        }

        const id = bot.mano[mejorPosicion].id;

        bot.jugarCarta(id, jugador);
           }

    console.log("\nEl bot terminó su turno.");
            }

// =====================================================
// 14. MOSTRAR ESTADO
// =====================================================

function mostrarEstado(jugador, bot) {
    console.log("\n========== ESTADO ==========");
    console.log(
        ${`jugador.nombre}: ${jugador.vida} HP | Escudo: ${jugador.escudo}`
    );
    console.log(
        ${`bot.nombre}: ${bot.vida} HP | Escudo: ${bot.escudo}`
    );
    console.log("============================");
}

// =====================================================
// 15. JUEGO PRINCIPAL
// =====================================================

async function iniciarJuego() {
    console.log("\n");
    console.log("==================================");
    console.log("          ⚔ ARENA DECK ⚔");
    console.log("       DUELO TÁCTICO DE CARTAS");
    console.log("==================================");

    const catalogo = crearCatalogo();

    const catalogoID = quickSort(
        [...catalogo],
        (a,b) => a.id - b.id
    );

    const catalogoNombre = quickSort(
        [...catalogo],
        (a, b) => normalizar(a.nombre).localeCompare(
            normalizar(b.nombre)
        )
    );

    console.log("\nCatálogo ordenado mediante QuickSort.");
    console.log("20 cartas disponibles.");

    const nombre = await rl.question(
        "\nEscribe tu nombre de jugador: "
    );

    const jugador = new Jugador(
        nombre.trim() || "Jugador",
        catalogoID
    );

    const bot = new Jugador("Bot", catalogoID);

    console.log("\n¡Comienza el duelo!");
    console.log("Ambos jugadores comienzan con 30 HP.");
    console.log("Tu objetivo es reducir la vida del bot a cero.");

    mostrarEstado(jugador, bot);

    let turno = 0;

    while (jugador.vida > 0 && bot.vida > 0) {
        turno++;

        console.log(`\n\n######## RONDA ${turno} ########)`;

        await turnoJugador(
            jugador,
            bot,
            catalogoID,
            catalogoNombre
        );

        if (jugador.vida <= 0 || bot.vida <= 0) {
            break;
        }

        turnoBot(bot, jugador);

        mostrarEstado(jugador, bot);
    }

    console.log("\n==================================");
    console.log("           FIN DEL DUELO");
    console.log("==================================");

    if (jugador.vida > 0) {
        console.log(¡FELICIDADES`${jugador.nombre}!)`;
        console.log("¡Has derrotado al bot!");
    } else {
        console.log("El bot ha ganado el duelo.");
        console.log("¡Inténtalo de nuevo!");
    }

    mostrarEstado(jugador, bot);

    rl.close();
}

// =====================================================
// 16. EJECUCIÓN
// =====================================================

iniciarJuego().catch(error => {
    console.error("Error en el juego:", error);
    rl.close();
});
