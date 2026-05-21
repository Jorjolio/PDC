<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>

<html>

<head>

    <meta charset="utf-8">
    <meta name="description" content="Videos - Management en AJAX">
    <meta name="author" content="Edgar Karpowicz">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Videos - Management en AJAX</title>

    <link rel="stylesheet" href="${pageContext.request.contextPath}/webjars/bootstrap/5.3.8/css/bootstrap.min.css">

    <script src="${pageContext.request.contextPath}/webjars/bootstrap/5.3.8/js/bootstrap.bundle.min.js" defer></script>
    <script src="./js/utils.js" defer></script>
    <script src="./js/ej_2.js" defer></script>

</head>

<body>

<header role="banner">

    <nav class="navbar border-bottom border-3 border-dark-subtle bg-dark-subtle">
        <div class="container-fluid justify-content-center">
        <span class="navbar-text h4 bold-text text-black">
          Registro y Edición de Videos
        </span>
        </div>
    </nav>

</header>

<main role="main">

    <jsp:useBean id="categoriasList" class="ar.edu.ubp.pdc.ej_2.Categorias" scope="session"></jsp:useBean>
    <jsp:useBean id="videosList" class="ar.edu.ubp.pdc.ej_2.ListaVideos" scope="session"></jsp:useBean>

    <div class="row m-2">

        <section class="col-12 col-md-6 col-lg-6" id="form-section" aria-labelledby="h4VideoForm">
            <h4 id="h4VideoForm"> VIDEO - FORM </h4>
            <div>
                <form id="formVideo" action="javascript:void(null)" method="POST">
                    <div class="mb-2 mt-2" id="divCategorias">
                        <label for="inputCategoria" class="form-label">Categoría</label>
                        <select class="form-select" id="inputCategoria" required>
                            <option selected disabled>Elige una opción</option>

                            <c:forEach var="option" items="${categoriasList.categorias}" varStatus="status">
                                <jsp:include page="options.jsp">
                                    <jsp:param name="value" value="${option.key}"></jsp:param>
                                    <jsp:param name="option" value="${option.value}"></jsp:param>
                                </jsp:include>
                            </c:forEach>

                        </select>
                    </div>
                    <div class="mb-2 mt-2">
                        <label for="inputTitulo" class="form-label">Título</label>
                        <input type="text" class="form-control" id="inputTitulo" placeholder="Título" required>
                    </div>
                    <div class="mb-2 mt-2">
                        <label for="inputAutor" class="form-label">Autor</label>
                        <input type="text" class="form-control" id="inputAutor" placeholder="Autor" required>
                    </div>
                    <div class="mb-2 mt-2">
                        <label for="inputURL" class="form-label">URL</label>
                        <input type="text" class="form-control" id="inputURL" placeholder="URL" required>
                    </div>
                    <div class="mb-2 mt-2">
                        <button id="btnAceptar" type="submit" class="btn btn-primary" aria-label="Aceptar Entrada">
                            Aceptar
                        </button>
                        <button id="btnCancelar" class="btn btn-warning" aria-label="Cancelar Entrada">Cancelar</button>
                    </div>
                </form>
            </div>
        </section>

        <section class="col-12 col-md-6 col-lg-6" id="videos-section" aria-labelledby="h4VideoList">
            <h4 id="h4VideoList"> VIDEO - LISTA </h4>
            <div>

                <ul class="list-group" id="listGroupVideos">

                    <%--                    <li class="list-group-item bg-dark-subtle">--%>
                    <%--                        <div class="row">--%>
                    <%--                            <div class="col-6">--%>
                    <%--                                <h5 class="bold"> HAPPY </h5>--%>
                    <%--                                <p style="font-size: smaller">AUTOR</p>--%>
                    <%--                            </div>--%>
                    <%--                            <div class="col-6 align-content-center" style="text-align: right">--%>
                    <%--                                <button class="btn btn-primary" aria-label="Editar Video"> Editar</button>--%>
                    <%--                                <button class="btn btn-danger" aria-label="Eliminar Video"> Eliminar</button>--%>
                    <%--                            </div>--%>
                    <%--                        </div>--%>
                    <%--                    </li>--%>

                    <%--                    <li class="list-group-item">--%>
                    <%--                        <div class="row">--%>
                    <%--                            <div class="col-6">--%>
                    <%--                                <h5 class="bold"> SAFAS </h5>--%>
                    <%--                                <p style="font-size: smaller">AUTOR</p>--%>
                    <%--                            </div>--%>
                    <%--                            <div class="col-6 align-content-center" style="text-align: right">--%>
                    <%--                                <button class="btn btn-primary" aria-label="Editar Video"> Editar</button>--%>
                    <%--                                <button class="btn btn-danger" aria-label="Eliminar Video"> Eliminar</button>--%>
                    <%--                            </div>--%>
                    <%--                        </div>--%>
                    <%--                    </li>--%>
                </ul>
            </div>
        </section>

    </div>

</main>

</body>

</html>