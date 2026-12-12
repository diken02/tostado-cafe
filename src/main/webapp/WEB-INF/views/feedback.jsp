<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Comentarios y sugerencias</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/assets/styles.css">
</head>
<body>
<%@ include file="_nav.jspf" %>
<main>
  <div class="page-heading">
    <div>
      <h1>Comentarios y sugerencias</h1>
      <p>Consulta los mensajes recibidos de tus clientes.</p>
    </div>
  </div>

  <section class="management-card" aria-labelledby="suggestions-heading">
    <h2 id="suggestions-heading">Sugerencias <span class="status">Privadas</span></h2>
    <c:choose>
      <c:when test="${empty suggestions}"><div class="empty">Aún no hay sugerencias.</div></c:when>
      <c:otherwise>
        <div class="table-wrap">
          <table class="feedback-table">
            <thead><tr><th>Nombre</th><th>Fecha</th><th>Mensaje</th></tr></thead>
            <tbody>
              <c:forEach items="${suggestions}" var="entry">
                <tr><td><c:out value="${entry.nombre}"/></td><td><c:out value="${entry.creado}"/></td><td class="feedback-message"><c:out value="${entry.mensaje}"/></td></tr>
              </c:forEach>
            </tbody>
          </table>
        </div>
      </c:otherwise>
    </c:choose>
  </section>

  <section class="management-card" aria-labelledby="comments-heading">
    <h2 id="comments-heading">Comentarios <span class="status available">Públicos</span></h2>
    <c:choose>
      <c:when test="${empty comments}"><div class="empty">Aún no hay comentarios.</div></c:when>
      <c:otherwise>
        <div class="table-wrap">
          <table class="feedback-table">
            <thead><tr><th>Nombre</th><th>Fecha</th><th>Mensaje</th></tr></thead>
            <tbody>
              <c:forEach items="${comments}" var="entry">
                <tr><td><c:out value="${entry.nombre}"/></td><td><c:out value="${entry.creado}"/></td><td class="feedback-message"><c:out value="${entry.mensaje}"/></td></tr>
              </c:forEach>
            </tbody>
          </table>
        </div>
      </c:otherwise>
    </c:choose>
  </section>
</main>
</body>
</html>
