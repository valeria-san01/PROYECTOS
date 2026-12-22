const readline = require("node:readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ANSI = {
    reset: "\x1b[0m",
    rojo: "\x1b[31m",
    verde: "\x1b[32m",
    amarillo: "\x1b[33m",
    cian: "\x1b[36m",
    negrita: "\x1b[1m"
};

function pintar(texto, color) {
    return `${color}${texto}${ANSI.reset}`;
}

function imprimirTablaCartas(cartas) {
    const colID = 4;
    const colNombre = 20;
    const colCosto = 5;
    const colTipo = 10;
    const colPoder = 5;
    const colRareza = 10;

    console.log(
        `| ${"ID".padEnd(colID)} | ${"Nombre".padEnd(colNombre)} ` +
        `| ${"Costo".padEnd(colCosto)} | ${"Tipo".padEnd(colTipo)} ` +
        `| ${"Poder".padEnd(colPoder)} | ${"Rareza".padEnd(colRareza)} |`
    );

    for (const carta of cartas) {
        console.log(
            `| ${String(carta.id).padEnd(colID)} | ${carta.nombre.padEnd(colNombre)} ` +
            `| ${String(carta.costo).padEnd(colCosto)} | ${carta.tipo.padEnd(colTipo)} ` +
            `| ${String(carta.poder).padEnd(colPoder)} | ${carta.rareza.padEnd(colRareza)} |`
        );
    }
}

// clasa carga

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
            `[${this.id}] ${this.nombre} | ${this.tipo} | ` +
            `Costo: ${this.costo} | Poder: ${this.poder} | ${this.rareza}`
        );
    }
}

// catalago

function crearCatalogo() {
    return [
        new Carta(101, "Golpe Rapido", 1, "Ataque", 3, "Comun"),
        new Carta(102, "Escudo de Madera", 1, "Defensa", 4, "Comun"),
        new Carta(103, "Pocion Menor", 1, "Curacion", 3, "Comun"),
        new Carta(104, "Daga Sombria", 2, "Ataque", 5, "Comun"),
        new Carta(105, "Muralla de Hierro", 2, "Defensa", 6, "Comun"),
        new Carta(106, "Vendaje Tactico", 2, "Curacion", 5, "Comun"),
        new Carta(107, "Flecha Ignea", 3, "Ataque", 7, "Poco Comun"),
        new Carta(108, "Barrera Runica", 3, "Defensa", 8, "Poco Comun"),
        new Carta(109, "Elixir Vital", 3, "Curacion", 7, "Poco Comun"),
        new Carta(110, "Espada Solar", 4, "Ataque", 9, "Poco Comun"),
        new Carta(111, "Bastion de Acero", 4, "Defensa", 10, "Poco Comun"),
        new Carta(112, "Lanza Electrica", 4, "Ataque", 10, "Rara"),
        new Carta(113, "Bendicion Ancestral", 4, "Curacion", 9, "Rara"),
        new Carta(114, "Martillo Sismico", 5, "Ataque", 12, "Rara"),
        new Carta(115, "Egida Titanica", 5, "Defensa", 13, "Rara"),
        new Carta(116, "Tormenta Arcana", 6, "Ataque", 15, "Epica"),
        new Carta(117, "Renacer Fenix", 6, "Curacion", 14, "Epica"),
        new Carta(118, "Santuario Blindado", 6, "Defensa", 16, "Epica"),
        new Carta(119, "Meteoro Carmesi", 7, "Ataque", 18, "Legendaria"),
        new Carta(120, "Juicio del Dragon", 8, "Ataque", 22, "Legendaria")
    ];
}

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function quickSort(arreglo, comparar) {
    if (arreglo.length <= 1) {
        return arreglo;
    }

    const indicePivote = Math.floor(arreglo.length / 2);
    const pivote = arreglo[indicePivote];

    const menores = [];
    const mayores = [];

    for (let i = 0; i < arreglo.length; i++) {
        if (i === indicePivote) {
            continue;
        }

        if (comparar(arreglo[i], pivote) < 0) {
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

function busquedaBinariaID(catalogo, id) {
    let izquierda = 0;
    let derecha = catalogo.length - 1;
    let comparaciones = 0;

    while (izquierda <= derecha) {
        const medio = Math.floor((izquierda + derecha) / 2);
        comparaciones++;

        if (catalogo[medio].id === id) {
            return { carta: catalogo[medio], comparaciones };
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
            return { carta: catalogo[medio], comparaciones };
        }

        if (nombre < nombreMedio) {
            derecha = medio - 1;
        } else {
            izquierda = medio + 1;
        }
    }

    return { carta: null, comparaciones };
}

class Nodo {
    constructor(dato) {
        this.dato = dato;
        this.siguiente = null;
    }
}

// nos sirve para probar las cartas 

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

//nos sirve para descartar cartas 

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

// mezclar mazo

function mezclar(arreglo) {
    for (let i = arreglo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temporal = arreglo[i];
        arreglo[i] = arreglo[j];
        arreglo[j] = temporal;
    }
    return arreglo;
}

// tienda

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
            const resultado = busquedaBinariaID(catalogo, idsIniciales[i]);
            if (resultado.carta !== null) {
                mazo.push(resultado.carta);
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
        console.log(pintar(`TURNO DE ${this.nombre}`, ANSI.cian));
        console.log(`Maná disponible: ${this.mana}`);
        console.log(`Vida: ${this.vida} | Escudo: ${this.escudo}`);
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

        imprimirTablaCartas(this.mano);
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

        console.log(`\n${this.nombre} juega: ${carta.nombre}`);

        if (carta.tipo === "Ataque") {
            console.log(`¡Ataque de ${carta.poder} puntos!`);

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
        } else if (carta.tipo === "Defensa") {
            this.escudo += carta.poder;
            console.log(`Escudo aumentado a ${this.escudo}`);
        } else if (carta.tipo === "Curacion") {
            const vidaAnterior = this.vida;
            this.vida = Math.min(30, this.vida + carta.poder);
            console.log(`Recuperaste ${this.vida - vidaAnterior} puntos de vida.`);
        }

        this.descartarDeMano(posicion);
        this.descarte.apilar(carta);

        console.log(`Vida de ${this.nombre}: ${this.vida}`);
        console.log(`Vida de ${rival.nombre}: ${rival.vida}`);

        return true;
    }

    descartarDeMano(posicion) {
        for (let i = posicion; i < this.mano.length - 1; i++) {
            this.mano[i] = this.mano[i + 1];
        }
        this.mano.length--;
    }
}

// tienda
async function tienda(catalogoID, catalogoNombre) {
    let salir = false;

    while (!salir) {
        console.log("\n================================");
        console.log(pintar("             TIENDA", ANSI.amarillo));
        console.log("================================");
        console.log("[1] Buscar carta por ID");
        console.log("[2] Buscar carta por nombre");
        console.log("[3] Mostrar catalogo completo");
        console.log("[4] Regresar");

        const opcion = await rl.question("\nIngrese opcion: ");

        switch (opcion.trim()) {
            case "1": {
                const entrada = await rl.question("Ingresa el ID: ");
                const id = Number(entrada);

                if (!Number.isInteger(id)) {
                    console.log("Ingresa un ID válido.");
                    break;
                }

                const resultado = busquedaBinariaID(catalogoID, id);
                console.log(`Comparaciones realizadas: ${resultado.comparaciones}`);

                if (resultado.carta !== null) {
                    console.log("\nCarta encontrada:");
                    imprimirTablaCartas([resultado.carta]);
                } else {
                    console.log("No se encontró una carta con ese ID.");
                }
                break;
            }

            case "2": {
                const nombre = await rl.question("Ingresa el nombre de la carta: ");
                const resultado = busquedaBinariaNombre(catalogoNombre, nombre);
                console.log(`Comparaciones realizadas: ${resultado.comparaciones}`);

                if (resultado.carta !== null) {
                    console.log("\nCarta encontrada:");
                    imprimirTablaCartas([resultado.carta]);
                } else {
                    console.log("No se encontró esa carta.");
                }
                break;
            }

            case "3":
                console.log("");
                imprimirTablaCartas(catalogoID);
                break;

            case "4":
                salir = true;
                break;

            default:
                console.log("Opción no válida.");
        }
    }
}

//turno jugador 
async function turnoJugador(jugador, rival, catalogoID, catalogoNombre) {
    jugador.comenzarTurno();

    let terminarTurno = false;

    while (!terminarTurno && jugador.vida > 0 && rival.vida > 0) {
        console.log("\n========== MENÚ DEL JUGADOR ==========");
        console.log("[1] Ver mi mano");
        console.log("[2] Jugar una carta");
        console.log("[3] Ordenar mi mano");
        console.log("[4] Abrir tienda y catalogo");
        console.log("[5] Terminar turno");

        console.log(`\nManá disponible: ${jugador.mana}`);

        const opcion = await rl.question("\nIngrese opcion: ");

        switch (opcion.trim()) {
            case "1":
                jugador.mostrarMano();
                break;

            case "2": {
                jugador.mostrarMano();

                if (jugador.mano.length === 0) {
                    console.log("No tienes cartas para jugar.");
                    break;
                }

                const entrada = await rl.question(
                    "\nIngresa el ID de la carta que deseas jugar: "
                );
                const id = Number(entrada);

                if (!Number.isInteger(id)) {
                    console.log("Ingresa un ID válido.");
                    break;
                }

                jugador.jugarCarta(id, rival);

                if (rival.vida <= 0) {
                    terminarTurno = true;
                    console.log(pintar("\n¡Has derrotado al rival!", ANSI.verde));
                }
                break;
            }

            case "3":
                jugador.ordenarMano();
                console.log("\nTu mano ha sido ordenada por ID mediante InsertionSort.");
                jugador.mostrarMano();
                break;

            case "4":
                await tienda(catalogoID, catalogoNombre);
                break;

            case "5":
                terminarTurno = true;
                console.log("\nHas terminado tu turno.");
                break;

            default:
                console.log("Opción no válida. Intenta nuevamente.");
        }
    }
}

//turno

function turnoBot(bot, jugador) {
    bot.comenzarTurno();

    console.log("\nEl bot está pensando...");

    while (bot.mana > 0 && bot.mano.length > 0 && bot.vida > 0 && jugador.vida > 0) {
        let mejorPosicion = -1;
        let mejorPuntuacion = -Infinity;

        for (let i = 0; i < bot.mano.length; i++) {
            const carta = bot.mano[i];
            if (carta.costo > bot.mana) continue;

            let puntuacion = 0;

            if (carta.tipo === "Ataque") {
                puntuacion = 10 + carta.poder;
                if (jugador.escudo === 0 && carta.poder >= jugador.vida) {
                    puntuacion += 100;
                }
            } else if (carta.tipo === "Curacion") {
                const vidaFaltante = 30 - bot.vida;
                if (vidaFaltante > 0) {
                    const curacion = Math.min(carta.poder, vidaFaltante);
                    puntuacion = 8 + curacion * 2;
                }
            } else if (carta.tipo === "Defensa") {
                puntuacion = 5 + carta.poder;
                if (bot.escudo === 0) puntuacion += 5;
            }

            if (puntuacion > mejorPuntuacion) {
                mejorPuntuacion = puntuacion;
                mejorPosicion = i;
            }
        }

        if (mejorPosicion === -1 || mejorPuntuacion <= 0) break;

        bot.jugarCarta(bot.mano[mejorPosicion].id, jugador);
    }

    console.log("\nEl bot terminó su turno.");
}

// vida
function mostrarEstado(jugador, bot) {
    console.log("\n========== ESTADO ==========");
    console.log(`${jugador.nombre}: ${jugador.vida} HP | Escudo: ${jugador.escudo}`);
    console.log(`${bot.nombre}: ${bot.vida} HP | Escudo: ${bot.escudo}`);
    console.log("============================");
}

// juego

async function jugarDuelo(catalogoID, catalogoNombre) {
    const nombre = await rl.question("\nEscribe tu nombre de jugador: ");
    const jugador = new Jugador(nombre.trim() || "Jugador", catalogoID);
    const bot = new Jugador("Bot", catalogoID);

    console.log("\n¡Comienza el duelo!");
    console.log("Ambos jugadores comienzan con 30 HP.");
    mostrarEstado(jugador, bot);

    let turno = 0;

    while (jugador.vida > 0 && bot.vida > 0) {
        turno++;
        console.log(`\n\n######## RONDA ${turno} ########`);

        await turnoJugador(jugador, bot, catalogoID, catalogoNombre);
        if (jugador.vida <= 0 || bot.vida <= 0) break;

        turnoBot(bot, jugador);
        mostrarEstado(jugador, bot);
    }

    console.log("\n==================================");
    console.log("           FIN DEL DUELO");
    console.log("==================================");

    if (jugador.vida > 0) {
        console.log(pintar(`¡FELICIDADES ${jugador.nombre}!`, ANSI.verde));
    } else {
        console.log(pintar("El bot ha ganado el duelo.", ANSI.rojo));
    }

    mostrarEstado(jugador, bot);
}

async function iniciarJuego() {
    const catalogo = crearCatalogo();
    const catalogoID = quickSort([...catalogo], (a, b) => a.id - b.id);
    const catalogoNombre = quickSort(
        [...catalogo],
        (a, b) => normalizar(a.nombre).localeCompare(normalizar(b.nombre))
    );

    let salir = false;

    while (!salir) {
        console.log(pintar("========= ARENA DECK =========", ANSI.rojo));
        console.log("[1] Jugar.");
        console.log("[2] Catalogo.");
        console.log("[3] Tienda");
        console.log("[4] Salir.");

        const opcion = await rl.question("Ingrese opcion: ");

        switch (opcion.trim()) {
            case "1":
                await jugarDuelo(catalogoID, catalogoNombre);
                break;

            case "2":
                console.log("");
                imprimirTablaCartas(catalogoID);
                console.log("");
                break;

            case "3":
                await tienda(catalogoID, catalogoNombre);
                break;

            case "4":
                salir = true;
                break;

            default:
                console.log("Opción no válida.");
        }
    }

    rl.close();
}

//ejecucion

iniciarJuego().catch(error => {
    console.error("Error en el juego:", error);
    rl.close();
});