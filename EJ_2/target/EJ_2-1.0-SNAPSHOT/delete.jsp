<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>

${sessionScope.videosList.deleteVideo(param.index)}

<jsp:include page="loadedVideos.jsp"></jsp:include>