package com.tostado.cafeteria.service;

import com.tostado.cafeteria.config.Passwords;
import com.tostado.cafeteria.repository.CrudRepository;
import java.sql.SQLException;
import java.util.Map;

public class CrudService {
    private final CrudRepository repository = new CrudRepository();

    public java.util.List<Map<String, Object>> list(String resource) throws SQLException {
        return repository.list(resource);
    }

    public Map<String, Object> find(String resource, long id) throws SQLException {
        return repository.find(resource, id);
    }

    public Map<String, Object> dashboard() throws SQLException {
        return repository.dashboard();
    }

    public void save(String resource, Map<String, String> values, Long id) throws SQLException {
        if ("empleados".equals(resource) && values.containsKey("contrasena_hash")) {
            values.put("contrasena_hash", Passwords.hash(values.get("contrasena_hash")));
        }
        repository.save(resource, values, id);
    }

    public void delete(String resource, long id) throws SQLException {
        repository.delete(resource, id);
    }
}
