package com.tostado.cafeteria.service;

import com.tostado.cafeteria.config.DatabaseConfig;
import com.tostado.cafeteria.model.OrderItem;
import com.tostado.cafeteria.model.OrderResult;
import com.tostado.cafeteria.model.Product;
import com.tostado.cafeteria.repository.ProductRepository;
import java.math.BigDecimal;
import java.sql.*;
import java.util.List;
import java.util.Set;

public class OrderService {
    private static final Set<String> TYPES = Set.of("local", "llevar", "delivery");
    private final ProductRepository products = new ProductRepository();

    public List<Product> menu() throws SQLException {
        return products.listAvailable();
    }

    public OrderResult create(String type, String customerName, Integer tableId,
                              List<OrderItem> items) throws SQLException {
        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException("Agrega al menos un producto");
        }
        String normalizedType = TYPES.contains(type) ? type : "local";
        if ("llevar".equals(normalizedType) || "delivery".equals(normalizedType)) {
            tableId = null;
        }

        try (Connection connection = DatabaseConfig.getConnection()) {
            connection.setAutoCommit(false);
            try {
                BigDecimal subtotal = calculateSubtotal(connection, items);
                int waitNumber = nextWaitNumber(connection);
                long orderId = insertOrder(connection, normalizedType, customerName,
                        subtotal, waitNumber, tableId);
                insertItems(connection, orderId, items);
                connection.commit();
                return new OrderResult(orderId, waitNumber, normalizedType);
            } catch (SQLException | RuntimeException exception) {
                connection.rollback();
                throw exception;
            } finally {
                connection.setAutoCommit(true);
            }
        }
    }

    private BigDecimal calculateSubtotal(Connection connection, List<OrderItem> items)
            throws SQLException {
        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderItem item : items) {
            if (item.cantidad() <= 0) {
                throw new IllegalArgumentException("La cantidad debe ser mayor que cero");
            }
            BigDecimal price = products.findAvailablePrice(connection, item.productoId());
            if (price == null) {
                throw new SQLException("Producto inexistente: " + item.productoId());
            }
            subtotal = subtotal.add(price.multiply(BigDecimal.valueOf(item.cantidad())));
        }
        return subtotal;
    }

    private int nextWaitNumber(Connection connection) throws SQLException {
        String sql = "SELECT COALESCE(MAX(numero_espera),0)+1 "
                + "FROM cafeteria_orden WHERE fecha>=CURDATE()";
        try (PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {
            result.next();
            return result.getInt(1);
        }
    }

    private long insertOrder(Connection connection, String type, String customerName,
                             BigDecimal subtotal, int waitNumber, Integer tableId)
            throws SQLException {
        String sql = "INSERT INTO cafeteria_orden "
                + "(tipo,estado,nombre_cliente,descuento_global,subtotal,total,"
                + "numero_espera,notas,mesa_id) "
                + "VALUES (?, 'pendiente', ?, 0, ?, ?, ?, '', ?)";
        try (PreparedStatement statement = connection.prepareStatement(
                sql, Statement.RETURN_GENERATED_KEYS)) {
            statement.setString(1, type);
            statement.setString(2, customerName == null ? "" : customerName);
            statement.setBigDecimal(3, subtotal);
            statement.setBigDecimal(4, subtotal);
            statement.setInt(5, waitNumber);
            if (tableId == null) {
                statement.setNull(6, Types.BIGINT);
            } else {
                statement.setLong(6, tableId);
            }
            statement.executeUpdate();
            try (ResultSet keys = statement.getGeneratedKeys()) {
                if (!keys.next()) {
                    throw new SQLException("No se genero el identificador del pedido");
                }
                return keys.getLong(1);
            }
        }
    }

    private void insertItems(Connection connection, long orderId, List<OrderItem> items)
            throws SQLException {
        String sql = "INSERT INTO cafeteria_itemorden "
                + "(cantidad,precio_unitario,descuento,notas,consumos_registrados,"
                + "orden_id,producto_id) VALUES (?, ?, 0, '', 0, ?, ?)";
        try (PreparedStatement statement = connection.prepareStatement(sql)) {
            for (OrderItem item : items) {
                BigDecimal price = products.findAvailablePrice(connection, item.productoId());
                if (price == null) {
                    throw new SQLException("Producto inexistente: " + item.productoId());
                }
                statement.setInt(1, item.cantidad());
                statement.setBigDecimal(2, price);
                statement.setLong(3, orderId);
                statement.setLong(4, item.productoId());
                statement.addBatch();
            }
            statement.executeBatch();
        }
    }
}
