package ar.edu.ubp.pdc.ej_2;

import java.util.LinkedList;
import java.util.List;

public class ListaVideos {

    private List<Video> videosList;

    public ListaVideos() {
        videosList = new LinkedList<Video>();
    }

    public ListaVideos(List<Video> videosList) {
        this.videosList = new LinkedList<Video>();
    }

    public List<Video> getVideosList() {
        return videosList;
    }

    public void setVideosList(List<Video> videosList) {
        this.videosList = videosList;
    }

    public void addVideo(Video v) {
        this.videosList.add(v);
    }

    public void deleteVideo(int index) {
        this.videosList.remove(index);
    }

    public void editVideo(int id, String t, String a, String u, String c) {
        var obtainedVideo = videosList.get(id);
        obtainedVideo.setTitulo(t);
        obtainedVideo.setAutor(a);
        obtainedVideo.setUrl(u);
        obtainedVideo.setCategoria(c);
    }

    public int getVideosCount() {
        return videosList.size();
    }
}
