package com.tostado.cafeteria.repository;

import com.tostado.cafeteria.config.DatabaseConfig;
import com.tostado.cafeteria.model.FeedbackEntry;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class FeedbackRepository {

    public void initialize() throws SQLException {
        try (Connection connection = DatabaseConfig.getConnection();
             Statement statement = connection.createStatement()) {
            statement.execute("CREATE TABLE IF NOT EXISTS cafeteria_comentario ("
                    + "id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,"
                    + "nombre VARCHAR(80) NOT NULL,"
                    + "mensaje VARCHAR(500) NOT NULL,"
                    + "creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,"
                    + "PRIMARY KEY (id)) ENGINE=InnoDB");
            statement.execute("CREATE TABLE IF NOT EXISTS cafeteria_sugerencia ("
                    + "id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,"
                    + "nombre VARCHAR(80) NOT NULL,"
                    + "mensaje VARCHAR(500) NOT NULL,"
                    + "creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,"
                    + "PRIMARY KEY (id)) ENGINE=InnoDB");
        }
    }

    public void addComment(String name, String message) throws SQLException {
        insert("cafeteria_comentario", name, message);
    }

    public void addSuggestion(String name, String message) throws SQLException {
        insert("cafeteria_sugerencia", name, message);
    }

    public List<FeedbackEntry> listComments(int limit) throws SQLException {
        return list("cafeteria_comentario", limit);
    }

    public List<FeedbackEntry> listSuggestions(int limit) throws SQLException {
        return list("cafeteria_sugerencia", limit);
    }

    private void insert(String table, String name, String message) throws SQLException {
        String sql = "INSERT INTO " + table + " (nombre, mensaje) VALUES (?, ?)";
        try (Connection connection = DatabaseConfig.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, name);
            statement.setString(2, message);
            statement.executeUpdate();
        }
    }

    private List<FeedbackEntry> list(String table, int limit) throws SQLException {
        String sql = "SELECT nombre, mensaje, creado FROM " + table
                + " ORDER BY id DESC LIMIT ?";
        List<FeedbackEntry> entries = new ArrayList<>();
        try (Connection connection = DatabaseConfig.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, limit);
            try (ResultSet rows = statement.executeQuery()) {
                while (rows.next()) {
                    entries.add(new FeedbackEntry(
                            rows.getString("nombre"),
                            rows.getString("mensaje"),
                            rows.getTimestamp("creado")));
                }
            }
        }
        return entries;
    }
}
