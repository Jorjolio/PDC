<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>

${sessionScope.videosList.editVideo(param.id, param.titulo, param.autor, param.url, param.categoria)}

<jsp:include page="videoListRow.jsp">
    <jsp:param name="index" value="${param.id + 1}"></jsp:param>
    <jsp:param name="titulo" value="${param.titulo}"></jsp:param>
    <jsp:param name="autor" value="${param.autor}"></jsp:param>
    <jsp:param name="categoria" value="${param.categoria}"></jsp:param>
    <jsp:param name="url" value="${param.url}"></jsp:param>
</jsp:include>
