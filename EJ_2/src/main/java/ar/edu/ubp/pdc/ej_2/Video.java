package ar.edu.ubp.pdc.ej_2;

public class Video {

    private String titulo, autor, url, categoria;

    public Video() {
    }

    public Video(String categoria, String url, String autor, String titulo) {
        this.categoria = categoria;
        this.url = url;
        this.autor = autor;
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getAutor() {
        return autor;
    }

    public void setAutor(String autor) {
        this.autor = autor;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }
}
