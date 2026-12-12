package com.tostado.cafeteria.controller;

import com.tostado.cafeteria.model.OrderItem;
import com.tostado.cafeteria.model.OrderResult;
import com.tostado.cafeteria.model.Product;
import com.tostado.cafeteria.service.OrderService;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@WebServlet(urlPatterns = {"/api/productos", "/api/pedidos"})
public class PublicOrderServlet extends HttpServlet {
    private static final Pattern PRODUCT_ITEM =
            Pattern.compile("\\{\"productoId\"\\s*:\\s*(\\d+)\\s*,\\s*\"cantidad\"\\s*:\\s*(\\d+)\\}");
    private final OrderService service = new OrderService();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");
        if (!"/api/productos".equals(request.getServletPath())) {
            response.sendError(HttpServletResponse.SC_NOT_FOUND);
            return;
        }
        try {
            List<Product> products = service.menu();
            StringBuilder json = new StringBuilder("[");
            for (int i = 0; i < products.size(); i++) {
                if (i > 0) {
                    json.append(',');
                }
                Product product = products.get(i);
                json.append('{')
                        .append("\"id\":").append(product.id()).append(',')
                        .append("\"nombre\":\"").append(jsonString(product.nombre())).append("\",")
                        .append("\"descripcion\":\"").append(jsonString(product.descripcion())).append("\",")
                        .append("\"precio\":").append(product.precio().toPlainString()).append(',')
                        .append("\"categoria\":\"").append(jsonString(product.categoria())).append("\",")
                        .append("\"imagen\":\"").append(jsonString(product.imagen())).append("\"}");
            }
            response.getWriter().write(json.append(']').toString());
        } catch (Exception exception) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\":\"No fue posible consultar los productos\"}");
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        request.setCharacterEncoding("UTF-8");
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");
        if (!"/api/pedidos".equals(request.getServletPath())) {
            response.sendError(HttpServletResponse.SC_NOT_FOUND);
            return;
        }

        String body = request.getReader().lines().reduce("", (left, right) -> left + right);
        String type = stringField(body, "tipo");
        String customerName = stringField(body, "nombreCliente");
        Integer tableId = integerField(body, "mesaId");
        List<OrderItem> items = productItems(body);
        try {
            OrderResult result = service.create(type, customerName, tableId, items);
            response.setStatus(HttpServletResponse.SC_CREATED);
            response.getWriter().write("{\"ordenId\":" + result.ordenId()
                    + ",\"numeroEspera\":" + result.numeroEspera()
                    + ",\"tipo\":\"" + jsonString(result.tipo()) + "\"}");
        } catch (IllegalArgumentException exception) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"error\":\""
                    + jsonString(exception.getMessage()) + "\"}");
        } catch (Exception exception) {
            exception.printStackTrace();
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\":\"No se pudo crear el pedido\"}");
        }
    }

    private String stringField(String body, String fieldName) {
        Matcher matcher = Pattern.compile("\"" + Pattern.quote(fieldName)
                + "\"\\s*:\\s*\"([^\"]*)\"").matcher(body);
        return matcher.find() ? matcher.group(1) : null;
    }

    private Integer integerField(String body, String fieldName) {
        Matcher matcher = Pattern.compile("\"" + Pattern.quote(fieldName)
                + "\"\\s*:\\s*(null|-?\\d+)").matcher(body);
        if (!matcher.find() || "null".equals(matcher.group(1))) {
            return null;
        }
        return Integer.valueOf(matcher.group(1));
    }

    private List<OrderItem> productItems(String body) {
        List<OrderItem> items = new ArrayList<>();
        Matcher matcher = PRODUCT_ITEM.matcher(body);
        while (matcher.find()) {
            items.add(new OrderItem(
                    Long.parseLong(matcher.group(1)),
                    Integer.parseInt(matcher.group(2))));
        }
        return items;
    }

    private String jsonString(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}
