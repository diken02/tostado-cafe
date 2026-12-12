package com.tostado.cafeteria.service;

import com.tostado.cafeteria.model.FeedbackEntry;
import com.tostado.cafeteria.repository.FeedbackRepository;
import java.sql.SQLException;
import java.util.List;

public class FeedbackService {
    private final FeedbackRepository repository;

    public FeedbackService() {
        this(new FeedbackRepository());
    }

    public FeedbackService(FeedbackRepository repository) {
        this.repository = repository;
    }

    public void initialize() throws SQLException {
        repository.initialize();
    }

    public void addComment(String name, String message) throws SQLException {
        repository.addComment(clean(name, 80), clean(message, 500));
    }

    public void addSuggestion(String name, String message) throws SQLException {
        repository.addSuggestion(clean(name, 80), clean(message, 500));
    }

    public List<FeedbackEntry> listComments() throws SQLException {
        return repository.listComments(50);
    }

    public List<FeedbackEntry> listSuggestions() throws SQLException {
        return repository.listSuggestions(500);
    }

    private String clean(String value, int max) {
        if (value == null) {
            return "";
        }
        String trimmed = value.trim();
        return trimmed.length() > max ? trimmed.substring(0, max) : trimmed;
    }
}
