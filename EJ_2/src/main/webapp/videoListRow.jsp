<%@ page contentType="text/html;charset=UTF-8" language="java" %>

<li id="${param.index}" class="list-group-item ${param.index % 2 == 0 ? 'bg-dark-subtle' : ''}">
    <div class="row">
        <div class="col-6">
            <h5 class="bold"> ${param.titulo} </h5>
            <p style="font-size: smaller">${param.autor}</p>
            <p class="d-none" style="font-size: smaller">${param.categoria}</p>
            <p class="d-none" style="font-size: smaller">${param.url}</p>
        </div>
        <div class="col-6 align-content-center" style="text-align: right">
            <button class="btn btn-primary" aria-label="Editar Video" onclick="editarVideo(this)"> Editar</button>
            <button class="btn btn-danger" aria-label="Eliminar Video" onclick="eliminarVideo(this)"> Eliminar</button>
        </div>
    </div>
</li>