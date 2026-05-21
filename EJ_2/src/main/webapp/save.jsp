<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>

<jsp:useBean id="video" class="ar.edu.ubp.pdc.ej_2.Video">
    <jsp:setProperty name="video" property="*"></jsp:setProperty>
    <%--  <jsp:setProperty name="beanInstanceName" property="propertyName" value="propertyValue" />--%>
</jsp:useBean>

${sessionScope.videosList.addVideo(video)}

<c:set var="index" value="${sessionScope.videosList.getVideosCount()}"/>

<jsp:include page="videoListRow.jsp">
    <jsp:param name="index" value="${index}"></jsp:param>
    <jsp:param name="titulo" value="${video.titulo}"></jsp:param>
    <jsp:param name="autor" value="${video.autor}"></jsp:param>
    <jsp:param name="categoria" value="${video.categoria}"></jsp:param>
    <jsp:param name="url" value="${video.url}"></jsp:param>
</jsp:include>
