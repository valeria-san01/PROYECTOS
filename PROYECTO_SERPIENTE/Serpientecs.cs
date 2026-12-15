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

    public int DireccionX = -1;
    public int DireccionY = 0;

    public Serpiente()
    {
        Cabeza = new NodoSegmento(10, 7);
        Cola = Cabeza;

        Avanzar(9, 7, true);
        Avanzar(8, 7, true);
    }

    public bool Contiene(int x, int y, bool ignorarCola)
    {
        NodoSegmento actual = Cabeza;

        while (actual != null)
        {
            if (ignorarCola && actual == Cola)
            {
                actual = actual.Siguiente;
                continue;
            }
            if (actual.X == x && actual.Y == y)
            return true;

            actual = actual.Siguiente;
        }
        return false;
    }

    public void Avanzar(int x, int y, bool crecer)
    {
        NodoSegmento nuevo =
            new NodoSegmento(x, y);

        nuevo.Siguiente = Cabeza;
        Cabeza.Anterior = nuevo;
        Cabeza = nuevo;

        if (!crecer)
        {
            NodoSegmento anterior = Cola.Anterior;

            anterior.Siguiente = null;
            Cola.Anterior = null;
            Cola = anterior;
        }

    }

    public void CambiarDireccion(int x, int y)
    {
        if (x == -DireccionX && y == - DireccionY )
            return;

        DireccionX = x;
        DireccionY = y;
    }
    public void Mover()
    {
        int nuevaX = Cabeza.X + DireccionX;
        int nuevaY = Cabeza.Y + DireccionY;

        if (!Contiene(nuevaX, nuevaY, true))
            Avanzar(nuevaX, nuevaY, false);
    }
}