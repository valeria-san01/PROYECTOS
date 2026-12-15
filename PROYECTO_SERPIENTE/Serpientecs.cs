using System;
using System.Threading;

public class NodoSegmento
{
    public int X;
    public int Y;

    public NodoSegmento Siguiente;
    public NodoSegmento Anterior;

    public NodoSegmento(int x, int y)
    {
        X = x;
        Y = y;
        Siguiente = null;
        Anterior = null;
    }
}

public class Serpiente
{
    public NodoSegmento Cabeza;
    public NodoSegmento Cola;
    public int Longitud;

    public int DireccionX = 1;
    public int DireccionY = 0;

    public Serpiente()
    {
        Cola = new NodoSegmento(14, 9);
        Cabeza = Cola;
        Longitud = 1;

        InsertarCabeza(15, 9);
        InsertarCabeza(16, 9);
    }

    public void InsertarCabeza(int x, int y)
    {
        NodoSegmento nuevo = new NodoSegmento(x, y);

        nuevo.Siguiente = Cabeza;
        nuevo.Anterior = null;

        Cabeza.Anterior = nuevo;
        Cabeza = nuevo;

        Longitud++;
    }

    public void EliminarCola()
    {
        if (Cola == null)
            return;

        if (Cabeza == Cola)
        {
            Cabeza = null;
            Cola = null;
        }
        else
        {
            Cola = Cola.Anterior;
            Cola.Siguiente = null;
        }

        Longitud--;
    }

    public void Crecer(int x, int y)
    {
        InsertarCabeza(x, y);
    }

    public bool Contiene(int x, int y, bool ignorarCola = false)
    {
        NodoSegmento actual = Cabeza;

        while (actual != null)
        {
            if (actual.X == x && actual.Y == y)
            {
                if (ignorarCola && actual == Cola)
                    return false;

                return true;
            }

            actual = actual.Siguiente;
        }

        return false;
    }

    public void Avanzar(int x, int y, bool crecer)
    {
        InsertarCabeza(x, y);

        if (!crecer)
            EliminarCola();
    }

    public void CambiarDireccion(int x, int y)
    {
        if (x == -DireccionX && y == -DireccionY)
            return;

        DireccionX = x;
        DireccionY = y;
    }

    public void LeerDireccion(ConsoleKey tecla)
    {
        switch (tecla)
        {
            case ConsoleKey.W:
            case ConsoleKey.UpArrow:
                CambiarDireccion(0, -1);
                break;

            case ConsoleKey.S:
            case ConsoleKey.DownArrow:
                CambiarDireccion(0, 1);
                break;

            case ConsoleKey.A:
            case ConsoleKey.LeftArrow:
                CambiarDireccion(-1, 0);
                break;

            case ConsoleKey.D:
            case ConsoleKey.RightArrow:
                CambiarDireccion(1, 0);
                break;
        }
    }

    public bool Mover(bool comer)
    {
        int nuevaX = Cabeza.X + DireccionX;
        int nuevaY = Cabeza.Y + DireccionY;

        if (Contiene(nuevaX, nuevaY, !comer))
            return false;

        Avanzar(nuevaX, nuevaY, comer);

        return true;
    }
}

public class Tablero
{
    public const int Ancho = 30;
    public const int Alto = 18;

    public int ComidaX;
    public int ComidaY;

    private Random aleatorio = new Random();

    public void GenerarComida(Serpiente serpiente)
    {
        do
        {
            ComidaX = aleatorio.Next(1, Ancho - 1);
            ComidaY = aleatorio.Next(1, Alto - 1);

        } while (serpiente.Contiene(ComidaX, ComidaY));
    }

    public void Dibujar(Serpiente serpiente, int puntos)
    {
        Console.SetCursorPosition(0, 0);

        Console.WriteLine("         JUEGO SNAKE");
        Console.WriteLine("Puntaje: " + puntos + " pts");
        Console.WriteLine("Longitud: " + serpiente.Longitud);
        Console.WriteLine();

        for (int y = 0; y < Alto; y++)
        {
            for (int x = 0; x < Ancho; x++)
            {
                if (x == 0 || x == Ancho - 1 ||
                    y == 0 || y == Alto - 1)
                {
                    Console.Write("#");
                }
                else if (x == serpiente.Cabeza.X &&
                         y == serpiente.Cabeza.Y)
                {
                    Console.Write("@");
                }
                else if (x == ComidaX && y == ComidaY)
                {
                    Console.Write("*");
                }
                else
                {
                    NodoSegmento actual =
                        serpiente.Cabeza.Siguiente;

                    bool cuerpo = false;

                    while (actual != null)
                    {
                        if (actual.X == x && actual.Y == y)
                        {
                            cuerpo = true;
                            break;
                        }

                        actual = actual.Siguiente;
                    }

                    Console.Write(cuerpo ? "o" : " ");
                }
            }

            Console.WriteLine();
        }

        Console.WriteLine();
        Console.WriteLine("Controles: W A S D");
        Console.WriteLine("Presiona Q para salir.");
    }
}

public class Juego
{
    private Serpiente serpiente;
    private Tablero tablero;

    private int puntos;
    private bool terminado;

    public Juego()
    {
        serpiente = new Serpiente();
        tablero = new Tablero();

        puntos = 0;
        terminado = false;

        tablero.GenerarComida(serpiente);
    }

    public void Iniciar()
    {
        Console.Clear();
        Console.CursorVisible = false;

        while (!terminado)
        {
            tablero.Dibujar(serpiente, puntos);

            while (Console.KeyAvailable)
            {
                ConsoleKey tecla = Console.ReadKey(true).Key;

                if (tecla == ConsoleKey.Q)
                {
                    terminado = true;
                    break;
                }

                serpiente.LeerDireccion(tecla);
            }

            if (terminado)
                break;

            int nuevaX = serpiente.Cabeza.X +
                         serpiente.DireccionX;

            int nuevaY = serpiente.Cabeza.Y +
                         serpiente.DireccionY;

            if (nuevaX <= 0 || nuevaX >= Tablero.Ancho - 1 ||
                nuevaY <= 0 || nuevaY >= Tablero.Alto - 1)
            {
                terminado = true;
                break;
            }

            bool comer =
                nuevaX == tablero.ComidaX &&
                nuevaY == tablero.ComidaY;

            if (!serpiente.Mover(comer))
            {
                terminado = true;
                break;
            }

            if (comer)
            {
                puntos += 10;
                tablero.GenerarComida(serpiente);
            }

            Thread.Sleep(150);
        }

        Console.Clear();
        Console.CursorVisible = true;

        Console.WriteLine("==========================");
        Console.WriteLine("       FIN DEL JUEGO");
        Console.WriteLine("==========================");
        Console.WriteLine("Puntaje final: " + puntos);
        Console.WriteLine("Longitud final: " + serpiente.Longitud);
        Console.WriteLine("Gracias por jugar Snake.");
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        Juego juego = new Juego();
        juego.Iniciar();
    }
}