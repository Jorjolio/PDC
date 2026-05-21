<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>

<jsp:useBean id="videosList" class="ar.edu.ubp.pdc.ej_2.ListaVideos" scope="session"></jsp:useBean>

<c:forEach var="video" items="${videosList.videosList}" varStatus="status">
    <jsp:include page="videoListRow.jsp">
        <jsp:param name="index" value="${status.index}"></jsp:param>
        <jsp:param name="titulo" value="${video.titulo}"></jsp:param>
        <jsp:param name="autor" value="${video.autor}"></jsp:param>
        <jsp:param name="categoria" value="${video.categoria}"></jsp:param>
        <jsp:param name="url" value="${video.url}"></jsp:param>
    </jsp:include>
</c:forEach>
