package com.tostado.cafeteria.repository;

import com.tostado.cafeteria.config.DatabaseConfig;
import com.tostado.cafeteria.model.Product;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ProductRepository {

    public List<Product> listAvailable() throws SQLException {
        String sql = "SELECT id,nombre,descripcion,precio,categoria,imagen "
                + "FROM cafeteria_producto WHERE disponible=1 ORDER BY id";
        List<Product> products = new ArrayList<>();
        try (Connection connection = DatabaseConfig.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {
            while (result.next()) {
                products.add(new Product(
                        result.getLong("id"),
                        result.getString("nombre"),
                        result.getString("descripcion"),
                        result.getBigDecimal("precio"),
                        result.getString("categoria"),
                        result.getString("imagen")));
            }
        }
        return products;
    }

    public java.math.BigDecimal findAvailablePrice(Connection connection, long productId)
            throws SQLException {
        String sql = "SELECT precio FROM cafeteria_producto WHERE id=? AND disponible=1";
        try (PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setLong(1, productId);
            try (ResultSet result = statement.executeQuery()) {
                return result.next() ? result.getBigDecimal("precio") : null;
            }
        }
    }
}
