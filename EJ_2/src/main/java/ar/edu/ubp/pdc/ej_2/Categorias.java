package ar.edu.ubp.pdc.ej_2;

import java.util.HashMap;

public class Categorias {

    private HashMap<Integer, String> categorias;

    public Categorias() {
        this.categorias = new HashMap<Integer, String>();
        categorias.put(1, "BLUE");
        categorias.put(2, "CLÁSICA");
        categorias.put(3, "COUNTRY");
        categorias.put(4, "FUNK");
        categorias.put(5, "HIP HOP");
        categorias.put(6, "JAZZ");
        categorias.put(7, "POP");
        categorias.put(8, "ROCK");
        categorias.put(9, "REGGAETON y TRAP");
        categorias.put(10, "ROCK ALTERNATIVO");
    }

    public HashMap<Integer, String> getCategorias() {
        return categorias;
    }

    public void setCategorias(HashMap<Integer, String> categorias) {
        this.categorias = categorias;
    }

    public String getCategoriaWithKey(int index) {
        return categorias.get(index);
    }
}
