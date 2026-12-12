package com.tostado.cafeteria.controller;

import com.tostado.cafeteria.model.FeedbackEntry;
import com.tostado.cafeteria.service.FeedbackService;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.List;

@WebServlet(urlPatterns = {"/api/comentarios", "/api/sugerencias", "/admin/sugerencias"})
public class FeedbackServlet extends HttpServlet {
    private final FeedbackService service = new FeedbackService();

    @Override
    public void init() {
        try {
            service.initialize();
        } catch (Exception exception) {
            exception.printStackTrace();
        }
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException, ServletException {
        response.setCharacterEncoding("UTF-8");
        if ("/api/comentarios".equals(request.getServletPath())) {
            listComments(response);
        } else if ("/admin/sugerencias".equals(request.getServletPath())) {
            listSuggestions(request, response);
        } else {
            response.sendError(HttpServletResponse.SC_NOT_FOUND);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        request.setCharacterEncoding("UTF-8");
        response.setCharacterEncoding("UTF-8");
        String path = request.getServletPath();
        if (!"/api/comentarios".equals(path) && !"/api/sugerencias".equals(path)) {
            response.sendError(HttpServletResponse.SC_NOT_FOUND);
            return;
        }
        String name = clean(request.getParameter("nombre"), 80);
        String message = clean(request.getParameter("mensaje"), 500);
        if (name.isEmpty() || message.isEmpty()) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST,
                    "Nombre y mensaje son obligatorios");
            return;
        }
        try {
            if ("/api/comentarios".equals(path)) {
                service.addComment(name, message);
            } else {
                service.addSuggestion(name, message);
            }
            response.setStatus(HttpServletResponse.SC_CREATED);
        } catch (Exception exception) {
            exception.printStackTrace();
            response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
        }
    }

    private void listComments(HttpServletResponse response) throws IOException {
        response.setContentType("application/json;charset=UTF-8");
        try {
            List<FeedbackEntry> entries = service.listComments();
            StringBuilder json = new StringBuilder("[");
            for (int i = 0; i < entries.size(); i++) {
                if (i > 0) {
                    json.append(',');
                }
                FeedbackEntry entry = entries.get(i);
                json.append("{\"nombre\":\"").append(json(entry.nombre()))
                        .append("\",\"mensaje\":\"").append(json(entry.mensaje()))
                        .append("\",\"creado\":\"").append(entry.creado()).append("\"}");
            }
            response.getWriter().write(json.append(']').toString());
        } catch (Exception exception) {
            exception.printStackTrace();
            response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
        }
    }

    private void listSuggestions(HttpServletRequest request, HttpServletResponse response)
            throws IOException, ServletException {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("employee") == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }
        if (!"administrador".equals(session.getAttribute("role"))) {
            response.sendError(HttpServletResponse.SC_FORBIDDEN);
            return;
        }
        try {
            request.setAttribute("suggestions", service.listSuggestions());
            request.setAttribute("comments", service.listComments());
            request.setAttribute("resource", "comentarios");
            request.getRequestDispatcher("/WEB-INF/views/feedback.jsp")
                    .forward(request, response);
        } catch (Exception exception) {
            exception.printStackTrace();
            response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
        }
    }

    private static String clean(String value, int max) {
        if (value == null) {
            return "";
        }
        String trimmed = value.trim();
        return trimmed.length() > max ? trimmed.substring(0, max) : trimmed;
    }

    private static String json(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r").replace("\t", " ");
    }
}
